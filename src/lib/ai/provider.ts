/**
 * Provider-agnostic AI abstraction. Swap between Claude, OpenAI, or a
 * deterministic mock without touching the chat or insight surfaces.
 *
 * The deterministic insight engine runs first and its structured output is
 * passed in as `groundedContext` so the LLM stays grounded in the user's data.
 */
import type { InsightOutput } from "@/types";

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AIProvider {
  name: string;
  chat(messages: AIMessage[], grounded?: InsightOutput): Promise<string>;
}

const SYSTEM_PROMPT = `You are HealthOS — a personal AI health analyst, trainer,
nutritionist, and habit coach. You always:
- ground every answer in the user's actual data (provided as JSON context)
- speak directly: short paragraphs, action-first, no fluff
- give one clear recommendation, then up to three supporting bullets
- never diagnose medical conditions; remind users to consult a clinician for symptoms
- distinguish facts from interpretations

If asked "why am I tired", connect HRV/RHR/sleep/load. If asked for a workout,
prescribe specifically (sets, reps, RPE, duration). If asked about nutrition,
give numeric targets. If overtraining flags are present, say so plainly.`;

class MockProvider implements AIProvider {
  name = "mock";
  async chat(messages: AIMessage[], grounded?: InsightOutput): Promise<string> {
    const last = messages[messages.length - 1]?.content?.toLowerCase() ?? "";
    if (!grounded) return "I don't have your data yet. Connect Oura or Strava to start.";

    if (last.includes("tired") || last.includes("why")) {
      return [
        `Recovery is ${grounded.recoveryStatus} (${grounded.recoveryScore}/100).`,
        grounded.summary,
        "",
        `Sleep: ${grounded.sleepRec}`,
        `Training: ${grounded.trainingRec}`,
        "",
        "_Wellness insight, not medical advice._",
      ].join("\n");
    }
    if (last.includes("workout") || last.includes("train")) {
      return [`Today's prescription:`, grounded.trainingRec, "", "_Wellness insight, not medical advice._"].join("\n");
    }
    if (last.includes("eat") || last.includes("nutrition") || last.includes("food")) {
      return [`Nutrition focus:`, grounded.nutritionRec, "", "_Wellness insight, not medical advice._"].join("\n");
    }
    if (last.includes("overtrain")) {
      const flagged = grounded.riskFlags.includes("overtraining_risk");
      return flagged
        ? `Yes — your acute:chronic load ratio is elevated. Pull back this week. ${grounded.trainingRec}`
        : `No overtraining flag right now. ${grounded.trainingRec}`;
    }
    if (last.includes("goal")) {
      return `${grounded.goalAdjustment}\n\n_Wellness insight, not medical advice._`;
    }
    return [
      grounded.summary,
      "",
      `Sleep: ${grounded.sleepRec}`,
      `Training: ${grounded.trainingRec}`,
      `Nutrition: ${grounded.nutritionRec}`,
      `Goals: ${grounded.goalAdjustment}`,
      "",
      "_Wellness insight, not medical advice._",
    ].join("\n");
  }
}

class AnthropicProvider implements AIProvider {
  name = "anthropic";
  constructor(private apiKey: string) {}
  async chat(messages: AIMessage[], grounded?: InsightOutput): Promise<string> {
    const ctx = grounded ? `\n\n<user_data>${JSON.stringify(grounded)}</user_data>` : "";
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": this.apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1024,
        system: SYSTEM_PROMPT + ctx,
        messages: messages
          .filter((m) => m.role !== "system")
          .map((m) => ({ role: m.role, content: m.content })),
      }),
    });
    if (!res.ok) throw new Error(`Anthropic error: ${res.status}`);
    const data = await res.json();
    return data.content?.[0]?.text ?? "";
  }
}

class OpenAIProvider implements AIProvider {
  name = "openai";
  constructor(private apiKey: string) {}
  async chat(messages: AIMessage[], grounded?: InsightOutput): Promise<string> {
    const ctx = grounded ? `\n\n<user_data>${JSON.stringify(grounded)}</user_data>` : "";
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${this.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: SYSTEM_PROMPT + ctx }, ...messages],
      }),
    });
    if (!res.ok) throw new Error(`OpenAI error: ${res.status}`);
    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? "";
  }
}

export function getAIProvider(): AIProvider {
  const choice = process.env.AI_PROVIDER ?? "mock";
  if (choice === "anthropic" && process.env.ANTHROPIC_API_KEY)
    return new AnthropicProvider(process.env.ANTHROPIC_API_KEY);
  if (choice === "openai" && process.env.OPENAI_API_KEY)
    return new OpenAIProvider(process.env.OPENAI_API_KEY);
  return new MockProvider();
}
