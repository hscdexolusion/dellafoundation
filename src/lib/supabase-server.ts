import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Supabase Auth client tied to the current request's cookies. Used only for team sign-in.
 * Server-side only. The anon key is not exposed to the browser.
 */
export async function serverSupabase() {
  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error("Supabase auth is not configured");

  const store = await cookies();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return store.getAll();
      },
      setAll(list) {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Cookies cannot be changed while a page is rendering. They are refreshed on the next action.
        }
      },
    },
  });
}
