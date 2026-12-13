// Supabase Edge Function starter for server-side AI calls.
// Configure the AI provider key as a Supabase Function secret, never in VITE_* variables.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders() });
  }
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders() });
  }

  const apiKey = Deno.env.get("AI_PROVIDER_API_KEY");
  if (!apiKey) {
    return Response.json({ error: "AI provider is not configured yet." }, { status: 503, headers: corsHeaders() });
  }

  // TODO: Verify the Supabase user JWT before processing personal portfolio data.
  // TODO: Validate and limit request size; never trust user-provided URLs blindly.
  const body = await req.json().catch(() => ({}));
  const task = String(body.task ?? "");
  const allowedTasks = ["search", "categorize", "portfolio_summary", "cv_draft"];
  if (!allowedTasks.includes(task)) {
    return Response.json({ error: "Unsupported task" }, { status: 400, headers: corsHeaders() });
  }

  // Provider-specific API request belongs here. Keep secrets server-side.
  return Response.json({
    message: "AI function scaffold is ready. Add a provider-specific API call and user-JWT verification.",
    acceptedTask: task
  }, { headers: corsHeaders() });
});

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "http://localhost:5173",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };
}
