import dotenv from "dotenv";
dotenv.config();
import Groq from "groq-sdk";

const client: Groq = new Groq({
  apiKey: process.env["GROQ_API_KEY"],
});

const chatCompletion: Groq.Chat.Completions.ChatCompletion =
  await client.chat.completions.create({
    messages: [
      {
        role: "user",
        content:
          "Explain the importance of low latency LLMs in one small paragraph.",
      },
    ],
    model: "openai/gpt-oss-20b",
    temperature: 2,
  });

// console.log(chatCompletion.choices[0]?.message?.content);
console.log(chatCompletion);
