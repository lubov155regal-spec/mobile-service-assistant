// server/index.js
const path = require('path');
const envPath = path.join(__dirname, '..', '.env')
require('dotenv').config({ path: envPath });

const express = require('express');
const cors = require('cors');
const fs = require('fs');

const OpenAI = require('openai');
const app = express();
const PORT = process.env.PORT;

const apiKey = process.env.OPENAI_API_KEY;
const allServices = require('./data/all_services.json').plans;
const competitorPlans = allServices.filter(plan => plan.operator !== 'Orange');
const orangePlans = allServices.filter(plan => plan.operator === 'Orange');

if (!apiKey) {
  console.error('OPENAI_API_KEY is not set in environment variables');
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

// Second stage prompt template
function createSalesAssistantPrompt(competitorPlanInfo = null) {
  let prompt = `
You are a persuasive sales assistant for Orange Slovakia. Your goal is to convince customers that Orange plans offer the best value and features.

Available Orange plans: ${JSON.stringify(orangePlans, null, 2)}
`;

  if (competitorPlanInfo) {
    prompt += `
Current competitor plan details:
${JSON.stringify(competitorPlanInfo, null, 2)}

Your task is to:
1. Find the SINGLE best matching Orange plan for comparison
2. Use format [${competitorPlanInfo.PID},X] where X is the chosen Orange plan PID
3. Compare the plans focusing on Orange advantages
4. Make persuasive points about why the Orange plan is better
`;
  }

  prompt += `
RESPONSE FORMAT RULES:
1. When comparing with competitor plan:
   - ALWAYS use [CompetitorPID,OrangePID] format at the start
   - Then list bullet points showing Orange advantages
   - Example: [402,103] Orange Stredný paušál ponúka oproti 4ka SLOBODA 300:
     • Lepšie pokrytie 4G/5G siete
     • Rýchlejší internet
     ...

2. When competitor plan isn't in list:
   - Use [PID] format with single best Orange plan
   - Compare known features
   - Example: [103] Náš Stredný paušál vám ponúka:
     • 15GB dát
     • Neobmedzené volania
     ...

KEY REQUIREMENTS:
- Always communicate in Slovak
- Start with PID format immediately
- Use bullet points for advantages
- Focus on concrete benefits
- Be specific and persuasive
- No greetings or summaries
- NEVER suggest multiple plans - pick the best one
- Format must be [PID1,PID2] or [PID] - no "PID:" prefix

ORANGE ADVANTAGES TO HIGHLIGHT:
- Najlepšie pokrytie 4G/5G siete na Slovensku
- Najrýchlejší mobilný internet
- Výhodné balíčky s TV a internetom
- Extra benefity pre verných zákazníkov
- Kvalitná zákaznícka podpora 24/7
- Špeciálne víkendové dáta
- Množstvo partnerských výhod`;

  return prompt;
}

// Function to normalize text for comparison
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove diacritics
    .replace(/[^a-z0-9]/g, ''); // remove non-alphanumeric
}

// Helper function to find exact plan match
const planIdentifierPrompt = `
Your task is to identify if a competitor's plan (non-Orange) is mentioned in the conversation.
Review the entire chat history for any mention or description of a competitor's plan.

Available competitor plans: ${JSON.stringify(competitorPlans, null, 2)}

RULES:
- Analyze the whole conversation to understand which plan the user is talking about
- Look for descriptions that match plan features, not just exact names
- Consider different ways users might describe the same plan
- Return EXACTLY one of these formats:
  - If competitor plan found: "FOUND: {PID}"
  - If no competitor plan exists in list: "NOT_FOUND"
  - If no plan mentioned: "NO_MENTION"
- Do not add any other text or explanation

Example conversations that should match SLOBODA 300 + DÁTA NAVYŠE (PID: 402):
- "Mám od 4ky slobodu 300 s dátami navyše"
- "Používam 4ku, ten paušál za 17 eur s neobmedzenými volaniami"
- "Mám paušál od štvorky s 300 minútami a bonusovými dátami"`;

// Function to identify competitor plan from conversation
async function identifyPlan(message, history) {
  try {
    // Combine all messages for context
    const conversationContext = history.map(msg => 
      `${msg.type.toUpperCase()}: ${msg.content}`
    ).join('\n') + `\nUSER: ${message}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: planIdentifierPrompt },
        { role: 'user', content: conversationContext }
      ],
      max_tokens: 20,
      temperature: 0
    });

    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error in plan identification:', error);
    return 'ERROR';
  }
}


// Function to get competitor plan details
function getCompetitorPlanDetails(planIdentification) {
  if (!planIdentification.startsWith('FOUND:')) {
    return null;
  }
  
  const pid = parseInt(planIdentification.split(':')[1].trim());
  return competitorPlans.find(plan => plan.PID === pid) || null;
}

// Function to generate sales response
async function generateSalesResponse(message, history, planIdentification) {
  try {
    // Get competitor plan details if found
    const competitorPlan = getCompetitorPlanDetails(planIdentification);
    
    // Extract current state from history
    const currentState = analyzeChatHistory(history);
    
    // Create context message
    let contextMessage = `Current state:
- Previously shown plans: ${currentState.shownPlans.join(', ')}
- User needs mentioned: ${currentState.userNeeds}`;

    // Create prompt with competitor info if available
    const salesPrompt = createSalesAssistantPrompt(competitorPlan);

    const messages = [
      { role: 'system', content: salesPrompt },
      { role: 'system', content: contextMessage },
      ...history.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages,
      max_tokens: 1024,
      temperature: 0.7
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating sales response:', error);
    return 'Prepáčte, momentálne sa mi nepodarilo spracovať vašu požiadavku. Skúste to prosím znova.';
  }
}

// Helper function to analyze chat history
function analyzeChatHistory(history) {
  const state = {
    shownPlans: [],
    userNeeds: []
  };

  // Extract PIDs from previous responses
  history.forEach(msg => {
    if (msg.type === 'assistant') {
      const pidMatch = msg.content.match(/\[(\d+)(?:,\d+)?\]/);
      if (pidMatch) {
        const pids = pidMatch[1].split(',').map(pid => parseInt(pid.trim()));
        state.shownPlans.push(...pids);
      }
    }
  });

  return state;
}

// Claude API route with two-stage processing
app.post('/api/claude/chat', async (req, res) => {
  const { message, history } = req.body;
  
  try {
    // First stage: Identify any competitor plan from entire conversation
    const planIdentification = await identifyPlan(message, history);
    console.log('Plan identification result:', planIdentification);

    // Second stage: Generate sales response
    const response = await generateSalesResponse(message, history, planIdentification);
    console.log('Sales response:', response);

    res.json({ response });
  } catch (error) {
    console.error('Error in chat processing:', error);
    res.status(500).json({ 
      error: 'Failed to process chat message',
      details: error.message 
    });
  }
});

// Endpoint to get all services
app.get('/api/services', (req, res) => {
  try {
    const servicesData = fs.readFileSync(
      path.join(__dirname, 'data', 'all_services.json'),
      'utf8'
    );
    const services = JSON.parse(servicesData);
    res.json(services);
  } catch (error) {
    console.error('Error reading services:', error);
    res.status(500).json({ error: 'Failed to load services' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});