import { NextRequest, NextResponse } from 'next/server';

// DeepSeek API integration for talent analysis
export async function POST(request: NextRequest) {
  try {
    const wizardData = await request.json();

    const prompt = `You are a career and talent analyst. Based on the following user responses from a talent discovery assessment, generate a personalized talent profile.

USER RESPONSES:
- Goals: ${JSON.stringify(wizardData.step1Goals)}
- Additional Notes: ${wizardData.step1Optional || 'None'}
- Selected Activities: ${JSON.stringify(wizardData.step2Activities)}
- Energy Scores: ${JSON.stringify(wizardData.step2EnergyScores)}
- Flow Moment Type: ${wizardData.step3MomentType}
- What They Were Doing: ${wizardData.step3WhatDoing}
- What Felt Good: ${JSON.stringify(wizardData.step3WhatFeltGood)}
- What Came Naturally: ${wizardData.step3NaturalPart}
- Social Mirror Traits: ${JSON.stringify(wizardData.step4SocialMirror)}

Generate a JSON response with EXACTLY this structure (no markdown, just raw JSON):
{
  "archetype": {
    "name": "THE [2-3 WORD ARCHETYPE NAME]",
    "tagline": "A one-sentence summary of their work style and superpower",
    "traits": ["trait1", "trait2", "trait3"]
  },
  "energyMap": {
    "fuel": ["energizing activity 1", "energizing activity 2"],
    "drain": ["draining activity 1", "draining activity 2"]
  },
  "topSkills": [
    {"name": "Skill Name", "level": 4},
    {"name": "Skill Name", "level": 3},
    {"name": "Skill Name", "level": 2}
  ],
  "possibleRoles": [
    {"title": "Role Title", "category": "Category", "matchPercent": 98},
    {"title": "Role Title", "category": "Category", "matchPercent": 92},
    {"title": "Role Title", "category": "Category", "matchPercent": 85}
  ],
  "experiments": [
    {"title": "Experiment Name", "description": "Brief description of the experiment"},
    {"title": "Experiment Name", "description": "Brief description of the experiment"},
    {"title": "Experiment Name", "description": "Brief description of the experiment"}
  ]
}

Make the archetype name creative and memorable (like "HYPER-FOCUS HUNTER", "PATTERN WHISPERER", "CHAOS NAVIGATOR"). 
Skills should have levels 1-5. Roles should have match percentages between 70-99%.
Experiments should be actionable one-week challenges.`;

    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'You are a career analyst AI. Always respond with valid JSON only, no markdown formatting or code blocks.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek API error:', errorText);
      throw new Error(`DeepSeek API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content in DeepSeek response');
    }

    // Parse the JSON response
    let analysisResult;
    try {
      // Remove any markdown code blocks if present
      const cleanedContent = content.replace(/```json\n?|\n?```/g, '').trim();
      analysisResult = JSON.parse(cleanedContent);
    } catch (parseError) {
      console.error('Failed to parse DeepSeek response:', content);
      throw new Error('Failed to parse AI response');
    }

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error('Analysis API error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze data' },
      { status: 500 }
    );
  }
}
