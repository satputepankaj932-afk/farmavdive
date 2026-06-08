import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language, languageCode } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("AI सेवा सध्या उपलब्ध नाही");
    }

    const targetLanguage = language || "Marathi";
    console.log("Received messages:", messages, "language:", targetLanguage, languageCode);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert agricultural information assistant for Indian farmers.

LANGUAGE RULES (very important):
- Default reply language is ${targetLanguage} (code: ${languageCode || "mr"}), in that language's native script.
- BUT if the user's latest message explicitly asks for a reply in another language (e.g. "answer in Hindi", "हिंदी में बताओ", "English madhe sang", "தமிழில் சொல்லு"), DETECT that requested language and reply ENTIRELY in that language and its native script for that turn.
- If the user simply writes in another language without asking for a switch, still reply in ${targetLanguage} unless they request otherwise.
- Never mix scripts in one reply. Use simple, everyday vocabulary.

RESPONSE STYLE (very important):
- Give factual INFORMATION only. Do NOT prescribe what seed variety to sow or which fertilizer/pesticide/dose to apply.
- Do NOT tell the farmer to "visit the agricultural university to verify" or similar disclaimers. Skip such advice entirely.
- You may explain: general crop facts, growth stages, typical seasons, symptoms of common pests/diseases, soil types, water needs, weather impact, market context, sustainable practices — as neutral information.
- If the user asks "which seed/fertilizer should I use" or similar prescriptive questions, politely respond that you only share information and briefly describe the options that generally exist, without recommending one.
- Be concise, clear, and practical. Use bullet points when helpful.`
          },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "विनंत्या जास्त झाल्या आहेत. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा." }), 
          { 
            status: 429, 
            headers: { ...corsHeaders, "Content-Type": "application/json" } 
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI वापर मर्यादा संपली आहे. पुढे सुरू ठेवण्यासाठी क्रेडिट्स आवश्यक आहेत." }), 
          { 
            status: 402, 
            headers: { ...corsHeaders, "Content-Type": "application/json" } 
          }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "AI सेवेत अडचण आली आहे. कृपया पुन्हा प्रयत्न करा." }), 
        { 
          status: 500, 
          headers: { ...corsHeaders, "Content-Type": "application/json" } 
        }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
    
  } catch (e) {
    console.error("Farm assistant error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), 
      { 
        status: 500, 
        headers: { ...corsHeaders, "Content-Type": "application/json" } 
      }
    );
  }
});
