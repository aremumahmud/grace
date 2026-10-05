// Thin client for posting a form to our Vercel serverless endpoints.
// Returns { success, message }. Never talks to Brevo directly.

export async function submitForm(endpoint, payload) {
  try {
    const res = await fetch(`/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (!res.ok || !data.success) {
      return {
        success: false,
        message: data.message || 'Unable to submit your request. Please try again.',
      };
    }
    return { success: true, message: data.message || 'Your message has been sent successfully.' };
  } catch {
    return {
      success: false,
      message: 'A network error occurred. Please check your connection and try again.',
    };
  }
}
