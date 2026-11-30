import type { AuthUser, UserRole } from "../types/auth.ts";

const PROFILE_DIALOG_SESSION_PREFIX = "iriswellness-profile-dialog-";

export function needsProfileCompletion(user: Pick<AuthUser, "role" | "isProfileCompleted" | "profileCompletionRequired">): boolean {
  if (user.role !== "USER") return false;
  if (user.profileCompletionRequired === false) return false;
  if (user.profileCompletionRequired === true) return user.isProfileCompleted !== true;
  return user.isProfileCompleted === false;
}

export function profileDialogSessionKey(userId: string) {
  return `${PROFILE_DIALOG_SESSION_PREFIX}${userId}`;
}

export function clearProfileDialogSession(userId?: string) {
  if (typeof sessionStorage === "undefined") return;
  if (userId) {
    sessionStorage.removeItem(profileDialogSessionKey(userId));
    return;
  }
  const keys: string[] = [];
  for (let index = 0; index < sessionStorage.length; index += 1) {
    const key = sessionStorage.key(index);
    if (key?.startsWith(PROFILE_DIALOG_SESSION_PREFIX)) keys.push(key);
  }
  keys.forEach((key) => sessionStorage.removeItem(key));
}

export function homePath(user: UserRole | Pick<AuthUser, "role" | "isProfileCompleted" | "profileCompletionRequired">): string {
  if (typeof user === "string") {
    return user === "ADMIN" ? "/admin" : "/dashboard";
  }
  if (user.role === "ADMIN") return "/admin";
  if (needsProfileCompletion(user)) return "/profile";
  return "/dashboard";
}
