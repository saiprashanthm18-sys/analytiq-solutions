export async function submitGoogleForm(actionUrl: string, params: Record<string, string>) {
  if (!actionUrl) {
    throw new Error('Google Form action URL not configured.')
  }

  const formData = new FormData()
  for (const [k, v] of Object.entries(params)) {
    formData.append(k, v)
  }

  // Google Forms does not send CORS headers; no-cors yields an opaque response.
  // If the request is blocked at the network level, fetch will throw.
  await fetch(actionUrl, {
    method: 'POST',
    mode: 'no-cors',
    body: formData,
  })
}

