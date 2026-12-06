"use client";

const LOCAL_PHONE_MAX_LENGTH = 10;
const NATIONAL_PHONE_MAX_LENGTH = 9;

function sanitizeAlgerianPhone(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, "");
  if (digits.length === 0) return "";

  const maxLength =
    digits[0] === "0" ? LOCAL_PHONE_MAX_LENGTH : NATIONAL_PHONE_MAX_LENGTH;
  return digits.slice(0, maxLength);
}

interface PhoneInputProps {
  name?: string;
  id?: string;
  hasError?: boolean;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  describedBy?: string;
}

export function PhoneInput({
  name = "phone",
  id = "phone",
  hasError = false,
  required = false,
  value,
  onChange,
  describedBy,
}: PhoneInputProps) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    onChange(sanitizeAlgerianPhone(event.target.value));
  }

  return (
    <div
      className={`flex items-center w-full max-w-xs rounded-md border bg-white focus-within:ring-2 focus-within:ring-neutral-900 focus-within:border-transparent ${
        hasError ? "border-red-500" : "border-neutral-300"
      }`}
    >
      <span
        aria-hidden="true"
        className="inline-flex items-center px-3 text-sm font-medium text-neutral-600 border-r border-neutral-200 select-none"
      >
        +213
      </span>
      <input
        id={id}
        name={name}
        type="tel"
        required={required}
        maxLength={LOCAL_PHONE_MAX_LENGTH}
        value={value}
        onChange={handleChange}
        placeholder="550 12 34 56"
        aria-invalid={hasError ? true : undefined}
        aria-describedby={describedBy}
        className="w-full px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none bg-transparent"
      />
    </div>
  );
}
