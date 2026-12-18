"use server";

import { redirect } from "next/navigation";
import { insertContactMessage, insertInterest, savePendingSubscriber } from "@/lib/db";
import type { FormState } from "@/lib/form-state";
import { notifyTeam, sendEmail } from "@/lib/email";
import { allowRequest } from "@/lib/rate-limit";
import { clientKey, keyedHash, looksAutomated, newToken } from "@/lib/security";
import { contactSchema, emailSchema, interestSchema } from "@/lib/validation";
import type { ZodError } from "zod";

const TEN_MINUTES = 10 * 60 * 1000;
const GENERIC_SUBSCRIBE_MESSAGE =
  "If this address is new to us, check your inbox for a link to confirm your subscription.";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function fieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

function logFailure(action: string, error: unknown) {
  // Log the failure type only, never the submitted content.
  const reason = error instanceof Error ? error.message : "unknown error";
  console.error(`[${action}] failed: ${reason}`);
}

// Order matters: real people always see validation messages. Only a valid submission
// that looks automated gets a silent success, so nothing is stored for bots.

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const automated = looksAutomated(formData);

  const values = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
    privacy: text(formData, "privacy"),
  };

  const key = await clientKey();
  if (!allowRequest(`contact:${key}`, 5, TEN_MINUTES)) {
    return {
      ok: false,
      message: "You have sent several messages recently. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = contactSchema.safeParse({
    name: values.name,
    email: values.email,
    message: values.message,
    privacy: values.privacy === "on",
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  if (automated) redirect("/thank-you?from=contact");

  try {
    await insertContactMessage({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      privacy_consent: true,
    });
  } catch (error) {
    logFailure("contact", error);
    return {
      ok: false,
      message: "We could not send your message. Please try again in a moment.",
      values,
    };
  }

  await notifyTeam("New contact message on the website").catch((error) => logFailure("notify", error));
  redirect("/thank-you?from=contact");
}

export async function submitInterest(_prev: FormState, formData: FormData): Promise<FormState> {
  const automated = looksAutomated(formData);

  const values = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    interest: text(formData, "interest"),
    message: text(formData, "message"),
    privacy: text(formData, "privacy"),
  };

  const key = await clientKey();
  if (!allowRequest(`interest:${key}`, 5, TEN_MINUTES)) {
    return {
      ok: false,
      message: "You have sent several requests recently. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = interestSchema.safeParse({
    name: values.name,
    email: values.email,
    interest: values.interest,
    message: values.message || undefined,
    privacy: values.privacy === "on",
  });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  if (automated) redirect("/thank-you?from=interest");

  try {
    await insertInterest({
      name: parsed.data.name,
      email: parsed.data.email,
      interest: parsed.data.interest,
      message: parsed.data.message,
      privacy_consent: true,
    });
  } catch (error) {
    logFailure("interest", error);
    return {
      ok: false,
      message: "We could not save your request. Please try again in a moment.",
      values,
    };
  }

  await notifyTeam("New involvement request on the website").catch((error) => logFailure("notify", error));
  redirect("/thank-you?from=interest");
}

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const automated = looksAutomated(formData);
  const values = { email: text(formData, "email") };

  const key = await clientKey();
  if (!allowRequest(`subscribe:${key}`, 3, TEN_MINUTES)) {
    return {
      ok: false,
      message: "Too many sign-up attempts. Please wait a few minutes and try again.",
      values,
    };
  }

  const parsed = emailSchema.safeParse({ email: values.email });
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please enter a valid email address.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  if (automated) return { ok: true, message: GENERIC_SUBSCRIBE_MESSAGE };

  const token = newToken();
  let status: Awaited<ReturnType<typeof savePendingSubscriber>>;
  try {
    status = await savePendingSubscriber(parsed.data.email, keyedHash(token));
  } catch (error) {
    logFailure("subscribe", error);
    return {
      ok: false,
      message: "We could not save your subscription. Please try again in a moment.",
      values,
    };
  }

  if (status === "pending") {
    try {
      const base = process.env.NEXT_PUBLIC_SITE_URL;
      if (!base) throw new Error("Public site URL is not configured");
      const link = new URL("/newsletter/confirm", base);
      link.searchParams.set("token", token);
      await sendEmail(
        parsed.data.email,
        "Confirm your subscription to Della Foundation",
        [
          "Thank you for asking to hear from Della Foundation.",
          "",
          "Confirm your subscription with this link. It works for 48 hours:",
          link.toString(),
          "",
          "If you did not ask to subscribe, you can ignore this email.",
        ].join("\n")
      );
    } catch (error) {
      logFailure("subscribe email", error);
      return {
        ok: false,
        message: "Your request was saved, but we could not send the confirmation email. Please try again in a moment.",
        values,
      };
    }
  }

  return { ok: true, message: GENERIC_SUBSCRIBE_MESSAGE };
}
