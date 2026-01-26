/**
 * Google Forms configuration (no backend).
 *
 * How to use:
 * - Create your Google Form(s)
 * - Get the form POST URL: https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
 * - For each input, get its "entry.<id>" name and paste below (or via env vars).
 *
 * Tip: you can optionally set values via Vite env vars (VITE_*), otherwise the
 * placeholder entry ids below must be replaced.
 */

export const contactGoogleForm = {
  actionUrl: (import.meta.env.VITE_CONTACT_FORM_ACTION_URL as string | undefined) ?? '',
  // Optional: a user-facing URL to open if the POST is blocked
  viewUrl: (import.meta.env.VITE_CONTACT_FORM_VIEW_URL as string | undefined) ?? '',
  fields: {
    fullName:
      (import.meta.env.VITE_CONTACT_ENTRY_FULL_NAME as string | undefined) ?? 'entry.0000000001',
    email: (import.meta.env.VITE_CONTACT_ENTRY_EMAIL as string | undefined) ?? 'entry.0000000002',
    message:
      (import.meta.env.VITE_CONTACT_ENTRY_MESSAGE as string | undefined) ?? 'entry.0000000003',
  },
}

export const appointmentGoogleForm = {
  actionUrl: (import.meta.env.VITE_APPOINTMENT_FORM_ACTION_URL as string | undefined) ?? '',
  // Optional: a user-facing URL to open if the POST is blocked
  viewUrl: (import.meta.env.VITE_APPOINTMENT_FORM_VIEW_URL as string | undefined) ?? '',
  fields: {
    fullName:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_FULL_NAME as string | undefined) ??
      'entry.0000000011',
    email:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_EMAIL as string | undefined) ?? 'entry.0000000012',
    phone:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_PHONE as string | undefined) ?? 'entry.0000000013',
    reason:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_REASON as string | undefined) ?? 'entry.0000000014',
    datePreference:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_DATE as string | undefined) ?? 'entry.0000000015',
    message:
      (import.meta.env.VITE_APPOINTMENT_ENTRY_MESSAGE as string | undefined) ??
      'entry.0000000016',
  },
}

