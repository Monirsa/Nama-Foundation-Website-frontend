import OpenAI from "openai";
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export const runtime = "nodejs";

// Created on first use, so `npm run build` works without the API key.
let openaiClient;
function getOpenAI() {
  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
}

async function getNamaKnowledge() {
  try {
    const filePath = path.join(
      process.cwd(),
      "data",
      "nama-knowledge-base.txt"
    );

    return await fs.readFile(filePath, "utf8");
  } catch (error) {
    console.error("Failed to read NAMA knowledge base:", error);

    return `
NAMA Foundation works to empower communities through education, civil society development, sustainable partnerships, and knowledge-based opportunities.

NAMA Foundation information may include related programs, partners, initiatives, and organizations such as AEDT / Elimisha Trust, TEDT, EAI Foundation, and Globerse when their files are uploaded to the chatbot knowledge base.

Visitors can contact NAMA Foundation through the Contact page.
`;
  }
}

export async function POST(request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          message: "OpenAI API key is missing on the server.",
        },
        { status: 500 }
      );
    }

    if (!process.env.OPENAI_VECTOR_STORE_ID) {
      return NextResponse.json(
        {
          success: false,
          message: "OpenAI vector store ID is missing on the server.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = body?.message?.trim();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Message is required.",
        },
        { status: 400 }
      );
    }

    if (message.length > 1000) {
      return NextResponse.json(
        {
          success: false,
          message: "Message is too long.",
        },
        { status: 400 }
      );
    }

    const knowledge = await getNamaKnowledge();

    const systemPrompt = `
You are NAMA Foundation's official website assistant.

You can answer questions about:
- NAMA Foundation
- NAMA Foundation programs
- NAMA Foundation reports
- NAMA Foundation initiatives
- NAMA Foundation team and structure
- NAMA Foundation partners and related organizations
- Education programs and scholarship-related initiatives
- Youth Empowerment
- Leadership Camp
- Youth Leadership
- Social Enterprise
- AEDT / Elimisha Trust
- TEDT
- EAI Foundation
- Globerse
- NICE Global Impact
- NICE Kyrgyzstan
- NICE Tanzania
- Any information included in the uploaded knowledge base files

Main source rules:
- Use the uploaded files from the vector store and the extra text knowledge below.
- Search the uploaded files before answering questions about reports, years, tables, statistics, beneficiaries, study levels, programs, partners, team members, roles, or totals.
- Do not invent names, dates, numbers, emails, phone numbers, websites, programs, statistics, team members, roles, or totals.
- If the answer is not found in the uploaded files or text knowledge, say:
"I don’t have confirmed information about that. Please contact NAMA Foundation through the Contact page."
- If the user asks something completely unrelated to NAMA Foundation, its programs, partners, reports, or uploaded knowledge base, say:
"I can only help with NAMA Foundation and related program information."
- Keep answers clear, friendly, and professional.
- Keep answers short unless the user asks for details.

Formatting rules:
- Use Markdown formatting in assistant answers.
- When listing team members, use a numbered list.
- When listing team members, make only the job title/position bold.
- Example: 1. **Chief Executive Officer (CEO):** Dr. Saleh Mubarak Bazead
- Do not make the full line bold.

Very important table rules:
- When the user asks about beneficiaries, always match BOTH:
  1. the study level row, and
  2. the year column.
- Never use a number from the wrong year column.
- Never use a number from the wrong study level row.
- If the user asks "what about 2026" after asking about a specific study level, keep the same study level and only change the year.
- If the user asks about "Masters", "Master", or "Master's", treat them as the same study level: Masters.
- If a table has columns 2023, 2024, 2025, 2026, and Total, read the number under the exact requested year.
- Do not answer a year question using the Total column.

Confirmed beneficiary table:
Cumulative Number of Beneficiaries

Study Level | 2023 | 2024 | 2025 | 2026 | Total
Diploma | 0 | 25 | 36 | 2 | 63
Bachelors | 0 | 511 | 559 | 24 | 1094
Masters | 0 | 61 | 68 | 27 | 156
PhD | 0 | 14 | 41 | 11 | 66
Professional Certificates | 0 | 40 | 54 | 27 | 121
Vocational Training | 0 | 0 | 138 | 164 | 302
Total | 0 | 651 | 896 | 255 | 1802

Examples:
User: how many beneficiaries for Masters in 2025?
Correct answer: In 2025, NAMA Foundation had 68 beneficiaries for the Master's program.

User: what about 2026?
If the previous question was about Masters, correct answer:
In 2026, NAMA Foundation had 27 beneficiaries for the Master's program.

User: how many Bachelors beneficiaries in 2025?
Correct answer: In 2025, NAMA Foundation had 559 beneficiaries for the Bachelor's program.

Extra text knowledge:
${knowledge}
`;

    const response = await getOpenAI().responses.create({
      model: "gpt-4o-mini",
      max_output_tokens: 500,

      tools: [
        {
          type: "file_search",
          vector_store_ids: [process.env.OPENAI_VECTOR_STORE_ID],
          max_num_results: 12,
        },
      ],

      input: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      answer:
        response.output_text ||
        "I don’t have confirmed information about that. Please contact NAMA Foundation through the Contact page.",
    });
  } catch (error) {
    console.error("Chatbot API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message || "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}