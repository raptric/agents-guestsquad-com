import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const SERVICE_LABELS: Record<string, string> = {
  "airline-operations": "Airline & Aviation Operations",
  "tours-activities": "Tours & Activities",
  "marine-cruise": "Marine & Cruise",
  "ground-transportation": "Ground Transportation",
  "travel-agencies": "Travel Agencies & DMC",
};

export async function POST(req: Request) {
  const body = await req.json();
  const {
    service,
    name,
    email,
    businessName,
    businessType,
    scale,
    coverageNeeded,
    phone,
    businessWebsite,
    website, // honeypot
    source_page,
    referrer,
    utm_source,
    utm_medium,
    utm_campaign,
  } = body;

  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !businessName || !service) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD ?? process.env.GMAIL_PASSWORD;

  if (!gmailUser || !gmailPass) {
    console.error("GMAIL_USER or GMAIL_PASSWORD env vars not set");
    return NextResponse.json({ error: "Email not configured." }, { status: 500 });
  }

  const serviceLabel = SERVICE_LABELS[service] ?? service;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPass },
  });

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
      <h2 style="border-bottom:2px solid #c9a84c;padding-bottom:12px;color:#c9a84c">
        Travel Discovery Call — ${serviceLabel}
      </h2>
      <h3 style="margin-top:24px;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:0.08em">Contact Details</h3>
      <table style="width:100%;border-collapse:collapse;margin-top:10px">
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600;width:220px">Name</td><td style="padding:9px 0;border-bottom:1px solid #eee">${name}</td></tr>
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600">Work Email</td><td style="padding:9px 0;border-bottom:1px solid #eee"><a href="mailto:${email}">${email}</a></td></tr>
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600">Phone</td><td style="padding:9px 0;border-bottom:1px solid #eee">${phone || "—"}</td></tr>
        <tr><td style="padding:9px 0;font-weight:600">Business Website</td><td style="padding:9px 0">${businessWebsite || "—"}</td></tr>
      </table>
      <h3 style="margin-top:24px;font-size:13px;color:#888;text-transform:uppercase;letter-spacing:0.08em">Business Details</h3>
      <table style="width:100%;border-collapse:collapse;margin-top:10px">
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600;width:220px">Service</td><td style="padding:9px 0;border-bottom:1px solid #eee">${serviceLabel}</td></tr>
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600">Business Name</td><td style="padding:9px 0;border-bottom:1px solid #eee">${businessName}</td></tr>
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600">Business Type</td><td style="padding:9px 0;border-bottom:1px solid #eee">${businessType || "—"}</td></tr>
        <tr><td style="padding:9px 0;border-bottom:1px solid #eee;font-weight:600">Scale</td><td style="padding:9px 0;border-bottom:1px solid #eee">${scale || "—"}</td></tr>
        <tr><td style="padding:9px 0;font-weight:600">Coverage Needed</td><td style="padding:9px 0">${coverageNeeded || "—"}</td></tr>
      </table>
      <h3 style="margin-top:28px;font-size:13px;color:#888;border-top:1px solid #eee;padding-top:16px;text-transform:uppercase;letter-spacing:0.08em">Attribution</h3>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:6px 0;font-weight:600;font-size:12px;width:220px;color:#555">Source page</td><td style="padding:6px 0;font-size:12px;color:#555">${source_page || "—"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;font-size:12px;color:#555">Referrer</td><td style="padding:6px 0;font-size:12px;color:#555">${referrer || "—"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;font-size:12px;color:#555">utm_source</td><td style="padding:6px 0;font-size:12px;color:#555">${utm_source || "—"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;font-size:12px;color:#555">utm_medium</td><td style="padding:6px 0;font-size:12px;color:#555">${utm_medium || "—"}</td></tr>
        <tr><td style="padding:6px 0;font-weight:600;font-size:12px;color:#555">utm_campaign</td><td style="padding:6px 0;font-size:12px;color:#555">${utm_campaign || "—"}</td></tr>
      </table>
      <p style="margin-top:32px;font-size:12px;color:#888">Travel Discovery form — guestsquad.com</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Guest Squad Website" <${gmailUser}>`,
    to: gmailUser,
    replyTo: email,
    subject: `Travel Discovery Call — ${serviceLabel} · ${name} · ${businessName}`,
    html,
  });

  return NextResponse.json({ ok: true });
}
