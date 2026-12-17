"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { serverSupabase } from "@/lib/supabase-server";
import { requireTeamMember, teamMemberRecord } from "@/lib/team-auth";
import { allowRequest } from "@/lib/rate-limit";
import { clientKey } from "@/lib/security";
import { audit, isKind, isUuid, saveNote, setHandled } from "@/lib/team-data";
import type { FormState } from "@/lib/form-state";

const FIFTEEN_MINUTES = 15 * 60 * 1000;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

async function underSignInLimit(bucket: string): Promise<boolean> {
  const key = await clientKey();
  return allowRequest(`${bucket}:${key}`, 10, FIFTEEN_MINUTES);
}

/** Checks a six-digit code, then confirms the account is on the team before letting it in. */
async function checkCode(code: string, factorIdFromSetup?: string): Promise<FormState> {
  const supabase = await serverSupabase();

  let factorId = factorIdFromSetup;
  if (!factorId) {
    const { data: factors } = await supabase.auth.mfa.listFactors();
    factorId = (factors?.totp ?? []).find((f) => f.status === "verified")?.id;
    if (!factorId) redirect("/team/setup-2fa");
  }

  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) {
    return { ok: false, message: "That code is not correct. Check your app and try again." };
  }

  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user || !(await teamMemberRecord(user.id))) {
    await supabase.auth.signOut({ scope: "local" });
    return { ok: false, message: "This account is not on the team." };
  }

  redirect("/team/submissions");
}

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await underSignInLimit("team-password"))) {
    return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
  }
  const email = text(formData, "email").trim().slice(0, 254);
  const password = text(formData, "password");
  if (!email || !password) {
    return { ok: false, message: "Enter your email address and password.", values: { email } };
  }

  let failed = false;
  try {
    const supabase = await serverSupabase();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    failed = Boolean(error);
  } catch {
    return { ok: false, message: "Sign-in is not available right now." };
  }
  if (failed) {
    return { ok: false, message: "Email or password is not correct.", values: { email } };
  }
  redirect("/team/sign-in");
}

export async function verifyCode(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await underSignInLimit("team-code"))) {
    return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
  }
  const code = text(formData, "code").replace(/\s+/g, "");
  if (!/^\d{6}$/.test(code)) {
    return { ok: false, message: "Enter the six-digit code from your app." };
  }
  return checkCode(code);
}

export async function setupVerify(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await underSignInLimit("team-code"))) {
    return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again." };
  }
  const factorId = text(formData, "factorId");
  if (!isUuid(factorId)) {
    return { ok: false, message: "This page has expired. Reload it and try again." };
  }
  const code = text(formData, "code").replace(/\s+/g, "");
  if (!/^\d{6}$/.test(code)) {
    return { ok: false, message: "Enter the six-digit code shown in your app." };
  }
  return checkCode(code, factorId);
}

export async function setHandledAction(formData: FormData): Promise<void> {
  const member = await requireTeamMember();
  const kind = text(formData, "kind");
  const id = text(formData, "id");
  const handled = text(formData, "handled") === "1";
  if (!isKind(kind) || !isUuid(id)) throw new Error("invalid submission");

  await setHandled(kind, id, handled);
  await audit(member.userId, handled ? "mark_handled" : "mark_new", `${kind}:${id}`);
  revalidatePath("/team/submissions");
  revalidatePath(`/team/submissions/${kind}/${id}`);
}

export async function saveNoteAction(formData: FormData): Promise<void> {
  const member = await requireTeamMember();
  const kind = text(formData, "kind");
  const id = text(formData, "id");
  if (!isKind(kind) || !isUuid(id)) throw new Error("invalid submission");

  const note = text(formData, "note").trim().slice(0, 2000);
  await saveNote(kind, id, note);
  await audit(member.userId, "save_note", `${kind}:${id}`);
  revalidatePath(`/team/submissions/${kind}/${id}`);
}
