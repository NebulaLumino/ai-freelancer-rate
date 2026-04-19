import { NextRequest, NextResponse } from 'next/server';

let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1',
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { inputs } = await req.json();
    const skills = inputs?.skills || '';
    const yearsExperience = inputs?.yearsExperience || '';
    const annualExpenses = inputs?.annualExpenses || '';
    const desiredIncome = inputs?.desiredIncome || '';
    const billableHours = inputs?.billableHours || '';

    const prompt = `You are a freelance business strategist and rate calculator. Calculate optimal freelance rates and project scopes based on:

Skills & Expertise: ${skills}
Years of Experience: ${yearsExperience}
Annual Business Expenses: $${annualExpenses}
Desired Annual Income: $${desiredIncome}
Available Billable Hours/Week: ${billableHours}

Provide:
1. Minimum hourly rate calculation (covering expenses + desired income + taxes)
2. Recommended project hourly/daily rates by skill level
3. Fixed-price project estimate ranges for common project types
4. Annual revenue projection at recommended rates
5. Contract scope estimation guide (what's included vs extra)
6. Rate negotiation tips for different client types
7. Value-based pricing recommendations
8. 3-tier pricing model (basic/standard/premium) with descriptions

Calculate taxes at 30% self-employment. Show all math. Format clearly.`;

    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
