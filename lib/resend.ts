import { Resend } from "resend";
import type { ConsultationFormData } from "./validation";

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(apiKey);
}

export function buildConsultationEmailHtml(
  data: ConsultationFormData,
  submittedAt: string
) {
  const rows = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Address / City", data.address],
    ["Preferred Date", data.preferredDate],
    ["Preferred Time", data.preferredTime],
    ["Monthly Bill", data.monthlyBill || "Not provided"],
    ["Message", data.message || "Not provided"],
    ["Submitted At", submittedAt],
  ];

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0f4c3a;width:160px;">${label}</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb;color:#374151;">${escapeHtml(String(value))}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#0f4c3a;padding:24px;border-radius:8px 8px 0 0;">
        <h1 style="color:#fbbf24;margin:0;font-size:22px;">New Consultation Request</h1>
        <p style="color:#d1fae5;margin:8px 0 0;font-size:14px;">Solar Home Solutions</p>
      </div>
      <div style="background:#ffffff;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
        <table style="width:100%;border-collapse:collapse;">${tableRows}</table>
      </div>
    </div>
  `;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
