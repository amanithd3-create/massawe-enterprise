import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const MODEL = "agnes-video-2.5-flash";
const API = "https://apihub.agnes-ai.com";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}
function readKey(name: string, jsonName?: string) {
  const direct = Deno.env.get(name);
  if (direct) return direct;
  if (jsonName) {
    const raw = Deno.env.get(jsonName);
    if (raw) {
      try { return JSON.parse(raw).default || ""; } catch { return ""; }
    }
  }
  return "";
}
function mapStatus(value: unknown) {
  const s = String(value || "").toLowerCase();
  if (["completed", "complete", "succeeded", "success", "done"].includes(s)) return "COMPLETED";
  if (["failed", "error", "cancelled", "canceled"].includes(s)) return "FAILED";
  if (["processing", "running", "in_progress"].includes(s)) return "IN_PROGRESS";
  return "IN_QUEUE";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "");
    if (!token) return json({ error: "Please sign in to generate videos." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = readKey("SUPABASE_ANON_KEY", "SUPABASE_PUBLISHABLE_KEYS");
    const serviceKey = readKey("SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEYS");
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return json({ error: "Supabase server configuration is incomplete." }, 500);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: userError } = await userClient.auth.getUser(token);
    if (userError || !userData.user) return json({ error: "Your session is invalid. Please sign in again." }, 401);
    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const body = await req.json();
    const action = body?.action;
    const { data: profile } = await admin.from("profiles").select("role").eq("id", userData.user.id).maybeSingle();
    if (action === "submit" && !["owner", "admin"].includes(profile?.role)) {
      return json({ error: "Video generation is currently in owner testing. Customer generation will open after subscription payment verification and usage limits are connected." }, 403);
    }

    const apiKey = Deno.env.get("AGNES_API_KEY");
    if (!apiKey) return json({
      error: "Agnes AI is connected in the studio, but its free API key is not configured yet. Add AGNES_API_KEY in Supabase Edge Function Secrets.",
      setup_required: true,
    }, 503);

    if (action === "submit") {
      const prompt = String(body.prompt || "").trim();
      if (!prompt || prompt.length > 4000) return json({ error: "Enter a prompt between 1 and 4,000 characters." }, 400);
      const seconds = Number(body.duration || 5);
      if (![4, 5, 6, 8, 10, 12].includes(seconds)) return json({ error: "Agnes free video supports clips from 4 to 12 seconds." }, 400);
      const ratio = String(body.aspect_ratio || "16:9");
      if (!["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"].includes(ratio)) return json({ error: "Choose a supported aspect ratio." }, 400);

      const response = await fetch(`${API}/v1/videos`, {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: MODEL,
          prompt,
          mode: "text",
          seconds: String(seconds),
          size: "720P",
          aspect_ratio: ratio,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail = result.detail || result.error || result.message || "Agnes AI could not accept this request.";
        return json({ error: response.status === 503 ? "Agnes AI's free shared queue is busy. Please try again shortly." : String(detail) }, response.status === 503 ? 503 : 502);
      }
      const videoId = result.video_id || result.id || result.task_id;
      if (!videoId) return json({ error: "Agnes AI returned no video ID. Please try again." }, 502);

      const { data: job, error: insertError } = await admin.from("creator_video_jobs").insert({
        user_id: userData.user.id,
        provider: "agnes",
        model: MODEL,
        fal_request_id: String(videoId),
        prompt,
        settings: { duration: seconds, aspect_ratio: ratio, size: "720P" },
        status: "IN_QUEUE",
      }).select("id, fal_request_id, status, created_at").single();
      if (insertError) return json({ error: "Agnes accepted the video, but saving its job record failed. Video ID: " + String(videoId) }, 500);
      return json({ job_id: job.id, request_id: job.fal_request_id, status: job.status, created_at: job.created_at, model: MODEL });
    }

    if (action === "status") {
      const videoId = String(body.request_id || "");
      if (!/^[a-zA-Z0-9_-]{6,150}$/.test(videoId)) return json({ error: "Invalid Agnes video ID." }, 400);
      const { data: job, error: jobError } = await admin.from("creator_video_jobs")
        .select("id, fal_request_id, status, video_url, provider_error")
        .eq("fal_request_id", videoId).eq("user_id", userData.user.id).maybeSingle();
      if (jobError || !job) return json({ error: "Video job not found." }, 404);

      const statusResponse = await fetch(`${API}/agnesapi?video_id=${encodeURIComponent(videoId)}&model_name=${encodeURIComponent(MODEL)}`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      const statusData = await statusResponse.json().catch(() => ({}));
      if (!statusResponse.ok) return json({ error: statusData.detail || statusData.error || "Could not check Agnes video status." }, 502);

      const state = mapStatus(statusData.status);
      const videoUrl = statusData.video_url || statusData.url || statusData.metadata?.url || job.video_url;
      const providerError = state === "FAILED" ? String(statusData.error || statusData.failure_reason || statusData.message || "Agnes AI video generation failed.") : null;
      const updates = { status: state, video_url: videoUrl, provider_error: providerError, updated_at: new Date().toISOString() };
      await admin.from("creator_video_jobs").update(updates).eq("id", job.id).eq("user_id", userData.user.id);
      return json({ job_id: job.id, request_id: videoId, status: state, video_url: videoUrl, error: providerError, progress: statusData.progress ?? null });
    }

    return json({ error: "Unknown action." }, 400);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unexpected Agnes AI service error." }, 500);
  }
});