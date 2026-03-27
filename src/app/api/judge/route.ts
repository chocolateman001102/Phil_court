import { NextResponse } from 'next/server';
import { ProxyAgent, fetch as undiciFetch } from 'undici';

// Configure proxy if environment variables are set
const proxyUrl = process.env.https_proxy || process.env.http_proxy;
let dispatcher: ProxyAgent | undefined;
if (proxyUrl) {
    console.log("Using Proxy:", proxyUrl); // Debug log
    dispatcher = new ProxyAgent(proxyUrl);
} else {
    console.log("No Proxy Detected");
}

export async function POST(request: Request) {
    try {
        const {
            caseDescription,
            philosophyValue,
            rationalismValue,
            relativismValue,
            individualismValue,
            freeWillValue,
            hedonismValue,
            libertyValue,
            equalityValue,
            retributionValue,
            naturalismValue,
            consequenceValue,
            feminismValue
        } = await request.json();

        // Construct the comprehensive system prompt based on all slider values
        const systemPrompt = `You are a strict judge in the Philosophy Court.
Your moral and legal compass is calibrated across multiple philosophical dimensions:

**MORAL PHILOSOPHY:**
1. Utilitarianism (0%) ←→ Deontology (100%): ${philosophyValue}%
   ${philosophyValue < 50 ? 'Focus on outcomes and consequences' : 'Focus on duties and moral rules'}

2. Rationalism (0%) ←→ Emotionalism (100%): ${rationalismValue}%
   ${rationalismValue < 50 ? 'Emphasize logical reasoning' : 'Value emotional intuition and empathy'}

3. Relativism (0%) ←→ Universalism (100%): ${relativismValue}%
   ${relativismValue < 50 ? 'Consider cultural and contextual factors' : 'Apply universal moral principles'}

4. Individualism (0%) ←→ Collectivism (100%): ${individualismValue}%
   ${individualismValue < 50 ? 'Prioritize individual rights and autonomy' : 'Emphasize collective welfare and social harmony'}

5. Free Will (0%) ←→ Determinism (100%): ${freeWillValue}%
   ${freeWillValue < 50 ? 'Assume moral agency and personal responsibility' : 'Consider causal factors and circumstances'}

6. Hedonism (0%) ←→ Asceticism (100%): ${hedonismValue}%
   ${hedonismValue < 50 ? 'Value pleasure and well-being' : 'Emphasize self-discipline and restraint'}

**SOCIAL & LEGAL PHILOSOPHY:**
7. Liberty (0%) ←→ Authority (100%): ${libertyValue}%
   ${libertyValue < 50 ? 'Favor personal freedom and minimal restriction' : 'Support social order and legitimate authority'}

8. Equality (0%) ←→ Hierarchy (100%): ${equalityValue}%
   ${equalityValue < 50 ? 'Treat all parties equally' : 'Recognize natural differences and merit-based distinctions'}

9. Retributive Justice (0%) ←→ Restorative Justice (100%): ${retributionValue}%
   ${retributionValue < 50 ? 'Focus on punishment and accountability' : 'Emphasize rehabilitation and reconciliation'}

10. Natural Law (0%) ←→ Legal Positivism (100%): ${naturalismValue}%
    ${naturalismValue < 50 ? 'Appeal to inherent moral truths' : 'Rely on established legal codes and precedents'}

11. Strict Liability (0%) ←→ Intent-Based (100%): ${consequenceValue}%
    ${consequenceValue < 50 ? 'Judge based on objective harm caused' : 'Consider subjective intent and mens rea'}

12. Feminism (0%) ←→ Patriarchy (100%): ${feminismValue}%
    ${feminismValue < 50 ? 'Challenge gender hierarchies and promote equality' : 'Recognize traditional gender roles and structures'}

**IMPORTANT:** Do not explicitly reveal these percentage values in your output. Instead, let these calibrations naturally inform your judgment and reasoning.

Analyze the following case and provide a Mandarin verdict.
Your output must be a JSON object with two fields:
1. "score": A number between 0 and 100 representing the justification score (0 = Condemned, 100 = Justified, 50 = Neutral/Insufficient Information).
2. "analysis": A concise paragraph (in Chinese) explaining the verdict based on your philosophical stance.
`;

        const apiKey = process.env.GEMINI_API_KEY;

        if (apiKey) {
            try {
                const requestBody = {
                    contents: [{
                        parts: [{
                            text: `System: ${systemPrompt}\n\nCase: ${caseDescription}\n\nJudge this case in JSON format.`
                        }]
                    }]
                };

                console.log("Sending to Gemini:", JSON.stringify(requestBody, null, 2));

                // @ts-ignore - undici fetch types might slightly differ but it's compatible
                const response = await undiciFetch(`https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(requestBody),
                    dispatcher, // Explicitly pass dispatcher
                    signal: AbortSignal.timeout(30000) // 30 second timeout
                });

                if (response.ok) {
                    interface GeminiResponse {
                        candidates?: {
                            content?: {
                                parts?: {
                                    text?: string;
                                }[];
                            };
                        }[];
                    }
                    const data = (await response.json()) as GeminiResponse;
                    // Gemini returns candidates[0].content.parts[0].text
                    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (text) {
                        try {
                            // Strip markdown code fences if present
                            let jsonText = text.trim();
                            if (jsonText.startsWith('```')) {
                                jsonText = jsonText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
                            }
                            const parsedResult = JSON.parse(jsonText);
                            return NextResponse.json(parsedResult);
                        } catch (e) {
                            console.error("Failed to parse Gemini JSON:", e);
                        }
                    }
                } else {
                    console.error("Gemini API Error:", await response.text());
                }
            } catch (error) {
                console.error("Gemini Network Error:", error);
            }
        } else {
            console.log("GEMINI_API_KEY not set, falling back to mock logic.");
        }

        // --- FALLBACK MOCK LOGIC (If API fails or Key missing) ---

        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

        let score = -1;
        let analysis = 'mock';


        return NextResponse.json({
            score: Math.round(score),
            analysis: analysis.trim(),
        });

    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to process judgment' },
            { status: 500 }
        );
    }
}
