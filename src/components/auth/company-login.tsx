"use client";

import { useLogin } from "@/hooks/auth/use-login";
import { LoginForm } from "./login-form";

export function CompanyLogin() {
  const { mutate, isPending, isSuccess } = useLogin();
  return <LoginForm portal="company" busy={isPending || isSuccess /* until the redirect lands */} onSubmit={mutate} />;
}
