import { Resend } from "resend";

// Form values are interpolated into the notification email's HTML, so escape them.
const escapeHtml = (value) =>
  String(value ?? "")
    .slice(0, 5000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// One label/value row of the lead email; values must already be escaped.
const row = (label, value) =>
  value
    ? `<tr><td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #666666; width: 40%;"><strong>${label}:</strong></td><td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #111111;">${value}</td></tr>`
    : "";


export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    // Handle OPTIONS Preflight request
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // Root info endpoint & Health check
    if ((url.pathname === "/" || url.pathname === "/health") && request.method === "GET") {
      return new Response(
        JSON.stringify({
          status: "OK",
          service: "2BHK Interiors Backend Worker",
          endpoints: ["/health", "/api/contact"],
          message: "API is active and ready to receive consultation inquiries."
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Contact API endpoint
    if (url.pathname === "/api/contact" && request.method === "POST") {
      try {
        const body = await request.json();
        const { website } = body;
        const name = escapeHtml(body.name).trim();
        const email = escapeHtml(body.email).trim();
        const phone = escapeHtml(body.phone).trim();
        const company = escapeHtml(body.company).trim();
        const message = escapeHtml(body.message);
        // Qualifying answers and where the visitor came from (all optional, short).
        const short = (v) => escapeHtml(String(v ?? "").slice(0, 300)).trim();
        const homeType = short(body.homeType);
        const timing = short(body.timing);
        const budget = short(body.budget);
        const landingPage = short(body.landingPage);
        const referrer = short(body.referrer);
        const formPage = short(body.formPage);

        // Honeypot field is hidden from people; bots that fill it get a success response and no email.
        if (website) {
          return new Response(JSON.stringify({ success: true, message: "Consultation request sent successfully" }), {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }

        if (!name || !email) {
          return new Response(
            JSON.stringify({
              success: false,
              message: "Name and email are required",
            }),
            {
              status: 400,
              headers: {
                ...corsHeaders,
                "Content-Type": "application/json",
              },
            }
          );
        }

        // Set with: npx wrangler secret put RESEND_API_KEY  (never commit the key)
        const apiKey = env?.RESEND_API_KEY;
        if (!apiKey) {
          console.error("RESEND_API_KEY secret is not set on the worker");
          return new Response(
            JSON.stringify({ success: false, message: "Failed to send consultation request" }),
            { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }

        const resend = new Resend(apiKey);

        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #262626; border-radius: 8px; background-color: #ffffff; color: #171717;">
            <div style="background-color: #121212; padding: 24px; text-align: center; border-radius: 6px 6px 0 0;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 2px;">2BHK INTERIORS</h1>
              <p style="color: #fbbf24; margin: 6px 0 0; font-size: 13px; letter-spacing: 1px; text-transform: uppercase;">Private Consultation Request</p>
            </div>
            <div style="padding: 24px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #666666; width: 40%;"><strong>Full Name:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #111111;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #666666;"><strong>Email Address:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #111111;"><a href="mailto:${email}" style="color: #2563eb;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #666666;"><strong>Phone Number:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #111111;">${phone ? `<a href="tel:${phone}" style="color: #2563eb;">${phone}</a>` : "Not provided"}</td>
                </tr>
                ${company ? `
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #666666;"><strong>City / Locality:</strong></td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #eeeeee; color: #111111;">${company}</td>
                </tr>
                ` : ""}
                ${row("Home Type", homeType)}
                ${row("Stage / Timing", timing)}
                ${row("Interiors Budget", budget)}
              </table>

              <div style="margin-top: 24px; padding: 16px; background-color: #f8f8f8; border-left: 4px solid #121212; border-radius: 4px;">
                <strong style="font-size: 13px; color: #444444; text-transform: uppercase; letter-spacing: 0.5px;">Project Notes / Vision:</strong>
                <p style="margin: 8px 0 0; color: #222222; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message || "No additional project notes provided."}</p>
              </div>
            </div>
            ${landingPage || referrer || formPage ? `
            <div style="padding: 0 24px 16px; font-size: 12px; color: #666666; line-height: 1.6;">
              <strong>Lead source</strong><br>
              First page this visit: ${landingPage || "Unknown"}<br>
              Came from: ${referrer || "Direct / unknown"}<br>
              Form sent from: ${formPage || "Unknown"}
            </div>
            ` : ""}
            <div style="text-align: center; padding: 16px; font-size: 11px; color: #888888; border-top: 1px solid #eeeeee;">
              Received from 2BHK Interiors Consultation Form
            </div>
          </div>
        `;

        const emailPromise = resend.emails
          .send({
            from: "2BHK Interiors <no-reply@inquiry.errorr.in>",
            to: ["akshat99055@gmail.com"],
            cc: ["errorr990551@gmail.com"],
            subject: `New Consultation Request: ${name}${homeType ? ` (${homeType}${company ? `, ${company}` : ""})` : ""}`,
            html: emailHtml,
          })
          .then((res) => console.log("Cloudflare Worker Resend SUCCESS:", res))
          .catch((err) => console.error("Cloudflare Worker Resend ERROR:", err));

        if (ctx && ctx.waitUntil) {
          ctx.waitUntil(emailPromise);
        } else {
          await emailPromise;
        }

        return new Response(
          JSON.stringify({ success: true, message: "Consultation request sent successfully" }),
          {
            status: 200,
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          }
        );
      } catch (err) {
        console.error("Worker Contact Form Error:", err);
        return new Response(
          JSON.stringify({ success: false, message: "Failed to send consultation request" }),
          {
            status: 500,
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          }
        );
      }
    }

    return new Response("Not Found", { status: 404, headers: corsHeaders });
  },
};
