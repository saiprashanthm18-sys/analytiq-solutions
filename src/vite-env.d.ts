/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_FORM_ACTION_URL?: string
  readonly VITE_CONTACT_FORM_VIEW_URL?: string
  readonly VITE_CONTACT_ENTRY_FULL_NAME?: string
  readonly VITE_CONTACT_ENTRY_EMAIL?: string
  readonly VITE_CONTACT_ENTRY_MESSAGE?: string

  readonly VITE_APPOINTMENT_FORM_ACTION_URL?: string
  readonly VITE_APPOINTMENT_FORM_VIEW_URL?: string
  readonly VITE_APPOINTMENT_ENTRY_FULL_NAME?: string
  readonly VITE_APPOINTMENT_ENTRY_EMAIL?: string
  readonly VITE_APPOINTMENT_ENTRY_PHONE?: string
  readonly VITE_APPOINTMENT_ENTRY_REASON?: string
  readonly VITE_APPOINTMENT_ENTRY_DATE?: string
  readonly VITE_APPOINTMENT_ENTRY_MESSAGE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

