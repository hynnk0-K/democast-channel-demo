"use client";

import { signIn } from "next-auth/react";

export async function signInWithCredentials(form) {
  const result = await signIn("credentials-login", {
    redirect: false,
    userId: form.userId,
    password: form.password
  });

  if (!result?.ok) {
    // console.log("로그인 실패", result);
    return { ok: false, data: result.error };
  }

  return { ok: true };
}

export async function signInWithSocial(provider) {
  const result = await signIn(provider, {
    redirect: false
  });

  if (!result?.ok) {
    // console.log("로그인 실패", result);
    return { ok: false, data: result.error };
  }

  return { ok: true };
}
