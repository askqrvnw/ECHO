
import "@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function verifyTelegram(initData: string, botToken: string) {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");

  if (!hash) return null;

  params.delete("hash");

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const encoder = new TextEncoder();

  const secretKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(botToken),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const secret = await crypto.subtle.sign(
    "HMAC",
    await crypto.subtle.importKey(
      "raw",
      encoder.encode("WebAppData"),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    ),
    encoder.encode(botToken),
  );

  const derivedKey = await crypto.subtle.importKey(
    "raw",
    secret,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const calculated = await crypto.subtle.sign(
    "HMAC",
    derivedKey,
    encoder.encode(dataCheckString),
  );

  const actualHash = [...new Uint8Array(calculated)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  if (actualHash !== hash) return null;

  const authDate = Number(params.get("auth_date"));
  const now = Math.floor(Date.now() / 1000);

  if (!authDate || now - authDate > 86400 || authDate > now + 30) {
    return null;
  }

  try {
    return JSON.parse(params.get("user") || "null");
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey =
      Deno.env.get("ECHO_SERVICE_ROLE_KEY") ||
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const anonKey =
      Deno.env.get("SUPABASE_ANON_KEY") ||
      Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");

    if (!supabaseUrl || !serviceKey || !anonKey || !botToken) {
      return json({ error: "Missing server configuration" }, 500);
    }

    const { initData } = await req.json();

    if (!initData || typeof initData !== "string") {
      return json({ error: "Missing Telegram initData" }, 400);
    }

    const telegramUser = await verifyTelegram(initData, botToken);

    if (!telegramUser?.id) {
      return json({ error: "Invalid or expired Telegram data" }, 401);
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const authClient = createClient(supabaseUrl, anonKey);

    const telegramId = String(telegramUser.id);
    const email = `telegram_${telegramId}@telegram.echo.invalid`;

    let { data: mapping, error: lookupError } = await admin
      .from("telegram_users")
      .select("user_id")
      .eq("telegram_id", telegramId)
      .maybeSingle();

    if (lookupError) throw lookupError;

    let userId = mapping?.user_id;

    if (!userId) {
      const temporaryPassword = crypto.randomUUID() +
        crypto.randomUUID() + "Aa1!";

      const { data: created, error: createError } =
        await admin.auth.admin.createUser({
          email,
          password: temporaryPassword,
          email_confirm: true,
        });

      if (createError) throw createError;
      if (!created.user) throw new Error("User creation failed");

      userId = created.user.id;

      const { error: insertError } = await admin
        .from("telegram_users")
        .insert({
          telegram_id: telegramId,
          user_id: userId,
        });

      if (insertError) throw insertError;
    }

    const { data: linkData, error: linkError } =
      await admin.auth.admin.generateLink({
        type: "magiclink",
        email,
      });

    if (linkError) throw linkError;

    const hashedToken = linkData.properties?.hashed_token;

    if (!hashedToken) {
      throw new Error("Magic link token unavailable");
    }

    const { data: sessionData, error: sessionError } =
      await authClient.auth.verifyOtp({
        email,
        token: hashedToken,
        type: "magiclink",
      });

    if (sessionError) throw sessionError;

    return json({
      success: true,
      user: sessionData.user,
      session: sessionData.session,
      telegram: {
        id: telegramId,
        first_name: telegramUser.first_name,
        username: telegramUser.username ?? null,
      },
    });
  } catch (error) {
    console.error("Telegram auth error:", error);
    return json({
      error: error instanceof Error ? error.message : "Authentication failed",
    }, 500);
  }
});
