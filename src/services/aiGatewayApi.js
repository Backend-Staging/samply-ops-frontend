import axios from "axios";

/**
 * Base URL for AI Gateway.
 * - REACT_APP_AI_GATEWAY_URL if set (e.g. http://localhost:8010)
 * - Else same-origin /api/ai-gateway (Nginx proxies to the gateway service)
 */
export function getAiGatewayBase() {
  const env = process.env.REACT_APP_AI_GATEWAY_URL;
  if (env) {
    const t = env.replace(/\/$/, "");
    if (t.startsWith("http")) {
      return t;
    }
    if (typeof window !== "undefined") {
      const path = t.startsWith("/") ? t : `/${t}`;
      return `${window.location.origin}${path}`;
    }
    return t;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/api/ai-gateway`;
  }
  return "http://localhost:8010";
}

const client = axios.create({
  headers: { "Content-Type": "application/json" },
  timeout: 120000,
});

/**
 * @param {{ user_id: string, message: string, conversation_id?: string }} payload
 * @returns {Promise<{ response: string, provider: string, tokens_used: number, requires_escalation: boolean }>}
 */
export async function sendChatMessage(payload) {
  const base = getAiGatewayBase();
  const { data } = await client.post(`${base}/api/chat/message`, {
    user_id: payload.user_id,
    message: payload.message,
    conversation_id: payload.conversation_id || undefined,
  });
  return data;
}
