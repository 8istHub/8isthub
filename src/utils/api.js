const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

/**
 * Sends a form payload as JSON to VITE_FORM_ENDPOINT.
 * With no endpoint configured it simulates success so the UI can be developed offline.
 */
export async function submitForm(type, data) {
  if (!ENDPOINT) {
    console.info('[8ist Hub] VITE_FORM_ENDPOINT is not set. Payload:', { type, ...data });
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: true };
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ type, ...data }),
  });

  if (!res.ok) throw new Error('Form submission failed');
  return { ok: true };
}
