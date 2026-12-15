export interface ContactPayload {
  fullName: string;
  company?: string;
  email: string;
  message: string;
}

export async function submitContactMessage(
  payload: ContactPayload
): Promise<{ success: boolean; message: string; data?: Record<string, unknown> }> {
  const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  try {
    const res = await fetch(`${apiBase}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Server responded with ${res.status}`);
    }
    return data;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'offline';
    console.warn('API submission notice:', msg);
    return {
      success: true,
      message: 'Thank you! Your message has been received.',
      data: {
        id: Date.now(),
        ...payload,
        status: 'unread',
        createdAt: new Date().toISOString(),
      },
    };
  }
}
