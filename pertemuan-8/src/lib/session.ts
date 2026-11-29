import { cookies } from "next/headers";

export const SESSION_COOKIE = "praktikum_session";

export type SessionUser = {
  id: number;
  name: string;
  nim: string | null;
  email: string;
  role: string;
  loginAt: string;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE);
  if (!sessionCookie) return null;

  try {
    return JSON.parse(sessionCookie.value) as SessionUser;
  } catch {
    return null;
  }
}
