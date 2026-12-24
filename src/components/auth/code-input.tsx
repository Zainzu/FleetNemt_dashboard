import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export const CODE_LENGTH = 6;

/** Six boxes for a 6-digit code. */
export function CodeInput({ value, onChange, label }: { value: string; onChange: (code: string) => void; label: string }) {
  return (
    <InputOTP
      maxLength={CODE_LENGTH}
      value={value}
      onChange={onChange}
      pattern="^\d*$"
      inputMode="numeric"
      autoComplete="one-time-code"
      autoFocus
      aria-label={label}
      containerClassName="justify-center"
    >
      <InputOTPGroup className="gap-1.5 sm:gap-2.5">
        {Array.from({ length: CODE_LENGTH }, (_, i) => (
          <InputOTPSlot
            key={i}
            index={i}
            className="h-12 w-[10.5vw] rounded-xl border text-lg font-semibold first:rounded-xl last:rounded-xl sm:size-14"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
