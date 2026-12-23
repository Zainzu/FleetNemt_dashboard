import { Lock } from "lucide-react";
import { toast } from "react-toastify";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { PasswordInput } from "@/components/password-input";

/** "Password" and "Confirm password" inputs. Read them with readNewPassword. */
export function NewPasswordFields({ label = "Password" }: { label?: string }) {
  return (
    <>
      <FormField label={label} htmlFor="password" hint="At least 8 characters.">
        <InputWithIcon icon={Lock}>
          <PasswordInput id="password" name="password" minLength={8} maxLength={128} autoComplete="new-password" className="h-12 rounded-xl" required />
        </InputWithIcon>
      </FormField>
      <FormField label={`Confirm ${label.toLowerCase()}`} htmlFor="confirm">
        <InputWithIcon icon={Lock}>
          <PasswordInput id="confirm" name="confirm" minLength={8} maxLength={128} autoComplete="new-password" className="h-12 rounded-xl" required />
        </InputWithIcon>
      </FormField>
    </>
  );
}

/** The new password, or null (after telling the user) if the two inputs differ. */
export function readNewPassword(form: FormData): string | null {
  const password = String(form.get("password") ?? ""); // never trim a password
  if (password === form.get("confirm")) return password;
  toast.error("The passwords don't match.");
  return null;
}
