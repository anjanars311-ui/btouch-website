import { siteConfig } from "../data/btouchData";

export async function submitToGoogleSheets(sheetName, payload = {}) {
  const submissionRecord = {
    sheetName,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  try {
    const existing = JSON.parse(localStorage.getItem("btouch_submissions") || "[]");
    existing.push(submissionRecord);
    localStorage.setItem("btouch_submissions", JSON.stringify(existing));
  } catch {
    // Ignore storage access errors in restricted browser contexts
  }

  const webhookUrl = siteConfig.googleSheetWebhookUrl?.trim();

  if (!webhookUrl || webhookUrl === "YOUR_DEPLOYED_WEB_APP_URL_HERE") {
    console.warn(
      "[BTouch] googleSheetWebhookUrl is not configured in btouchData.js. Saved locally only."
    );
    return { ok: false, mode: "local_preview" };
  }

  try {
    await fetch(webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(submissionRecord),
    });

    return { ok: true, mode: "google_sheets" };
  } catch (error) {
    console.error("[BTouch] Failed to submit form to Google Sheets:", error);
    return { ok: false, mode: "error", error };
  }
}