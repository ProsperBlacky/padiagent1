import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { answers } = await req.json();

  const prompt = `
You are PADI AI career strategist.

Analyze this user based on answers:

${answers.join(" | ")}

Return ONLY valid JSON:
{
  "personality": "",
  "bestSkill": "",
  "roadmap": ["step 1", "step 2", "step 3"]
}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const text = response.choices[0].message.content;

  return Response.json(JSON.parse(text));
}