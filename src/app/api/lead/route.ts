export async function POST(req: Request) {

  const data = await req.json();

  const scriptUrl =
    "https://script.google.com/macros/s/AKfycbxJOYfKdsWgqZAwNpCBv4xt8WCsC1UW1Gadok6jcEmRi-b2aYIt5EGu-bUfBnnzeOHl/exec";

  const formData = new URLSearchParams();

  Object.entries(data).forEach(([key, value]) => {
    formData.append(key, value as string);
  });

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      body: formData,
    });

    // The Apps Script replies with {"result":"success"} once the row is saved.
    // Anything else (e.g. Google's "Access denied" HTML page) means it was not saved.
    const text = await res.text();
    let result: { result?: string; error?: string } | null = null;
    try {
      result = JSON.parse(text);
    } catch {
      // not JSON — handled below
    }

    if (!res.ok || result?.result !== "success") {
      console.error(
        `[api/lead] Google Script did not save the lead (HTTP ${res.status}):`,
        result?.error ?? text.slice(0, 200)
      );
      return Response.json({ success: false }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("[api/lead] Could not reach Google Script:", err);
    return Response.json({ success: false }, { status: 502 });
  }
}