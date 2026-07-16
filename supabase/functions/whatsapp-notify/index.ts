import { serve } from "http";

const WHATSAPP_ACCESS_TOKEN = Deno.env.get('WHATSAPP_ACCESS_TOKEN');
const WHATSAPP_PHONE_NUMBER_ID = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID');
const DESTINATION_PHONE_NUMBER = Deno.env.get('DESTINATION_PHONE_NUMBER');

serve(async (req) => {
  try {
    const payload = await req.json();

    // pg_net payload structure:
    // { "type": "INSERT", "table": "contact_messages", "record": { ... }, "schema": "public", ... }
    
    if (payload.type !== 'INSERT') {
      return new Response("Not an INSERT event, skipping", { status: 200 });
    }

    const table = payload.table;
    const record = payload.record;

    let messageText = '';

    if (table === 'contact_messages') {
      messageText = `🔔 *New Contact Message*\n\n` +
        `👤 *Name:* ${record.name}\n` +
        `📧 *Email:* ${record.email}\n` +
        `📝 *Subject:* ${record.subject || 'N/A'}\n` +
        `💬 *Message:* ${record.message}\n\n` +
        `🕒 *Submitted At:* ${new Date(record.created_at).toLocaleString()}`;
    } else if (table === 'project_inquiries') {
      messageText = `🚀 *New Project Inquiry*\n\n` +
        `👤 *Name:* ${record.name}\n` +
        `📧 *Email:* ${record.email}\n` +
        `🏢 *Company:* ${record.company || 'N/A'}\n` +
        `📱 *Phone:* ${record.phone || 'N/A'}\n` +
        `💼 *Project Type:* ${record.project_type || 'N/A'}\n` +
        `💰 *Budget:* ${record.budget || 'N/A'}\n` +
        `⏳ *Timeline:* ${record.timeline || 'N/A'}\n` +
        `📝 *Requirements:* ${record.description || 'N/A'}\n\n` +
        `🕒 *Submitted At:* ${new Date(record.created_at).toLocaleString()}`;
    } else {
      return new Response("Unknown table, skipping", { status: 200 });
    }

    // Call WhatsApp API
    if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !DESTINATION_PHONE_NUMBER) {
      console.error("Missing WhatsApp credentials in environment variables.");
      return new Response("Configuration Error", { status: 500 });
    }

    const whatsappUrl = `https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

    const whatsappPayload = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: DESTINATION_PHONE_NUMBER,
      type: "text",
      text: {
        preview_url: false,
        body: messageText
      }
    };

    const response = await fetch(whatsappUrl, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(whatsappPayload)
    });

    const responseData = await response.json();

    if (!response.ok) {
      console.error("WhatsApp API Error:", responseData);
      return new Response(JSON.stringify({ error: "Failed to send WhatsApp message" }), { status: 500 });
    }

    return new Response(JSON.stringify({ success: true, data: responseData }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    console.error("Webhook processing error:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
});
