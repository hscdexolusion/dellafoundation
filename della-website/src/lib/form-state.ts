// Shared shape for form results. Kept in its own file because "use server" files may only export async functions.
export type FormState = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

export const initialFormState: FormState = { ok: false };
