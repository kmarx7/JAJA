import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
};

export function PrimaryButton({ children, onClick, disabled, type = "button", className = "" }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`w-full rounded-2xl bg-lavender px-5 py-4 text-base font-bold text-night-950 shadow-soft transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, disabled, type = "button", className = "" }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`w-full rounded-2xl border border-white/12 bg-white/7 px-5 py-4 text-base font-semibold text-white transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      {children}
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[28px] border border-white/10 bg-white/[0.075] p-5 shadow-soft backdrop-blur ${className}`}>
      {children}
    </section>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  rows,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  rows?: number;
}) {
  const className =
    "w-full rounded-2xl border border-white/10 bg-night-950/70 px-4 py-4 text-base text-white outline-none placeholder:text-white/34 focus:border-lavender/70";

  if (rows) {
    return (
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${className} resize-none`}
      />
    );
  }

  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      type={type}
      className={className}
    />
  );
}

export function ChipSelector<T extends string>({
  options,
  selected,
  onChange,
  multi = false,
}: {
  options: { value: T; label: string }[];
  selected: T | T[];
  onChange: (value: T | T[]) => void;
  multi?: boolean;
}) {
  const selectedList = Array.isArray(selected) ? selected : [selected];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selectedList.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              if (!multi) {
                onChange(option.value);
                return;
              }
              const next = isSelected
                ? selectedList.filter((item) => item !== option.value)
                : [...selectedList, option.value];
              onChange(next);
            }}
            className={`rounded-full border px-4 py-3 text-sm font-semibold transition ${
              isSelected
                ? "border-mint bg-mint/16 text-mint"
                : "border-white/10 bg-white/[0.06] text-white/72"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function ProgressStepper({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 flex-1 rounded-full ${index <= current ? "bg-mint" : "bg-white/12"}`}
        />
      ))}
    </div>
  );
}

export function StatusBanner({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-3xl border border-mint/25 bg-mint/12 p-4">
      <p className="text-sm font-bold text-mint">{title}</p>
      <p className="mt-1 text-sm leading-6 text-white/74">{description}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-3 rounded-full bg-mint px-4 py-2 text-sm font-bold text-night-950"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export function TimerDisplay({ value, progress }: { value: string; progress: number }) {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] shadow-soft">
        <span className="text-5xl font-bold tabular-nums text-white">{value}</span>
      </div>
      <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-mint transition-all" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
      </div>
    </div>
  );
}
