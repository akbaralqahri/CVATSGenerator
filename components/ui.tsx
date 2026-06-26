"use client";

import React from "react";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import clsx from "clsx";

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  className?: string;
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
  className,
}: FieldProps) {
  return (
    <label className={clsx("block", className)}>
      <span className="label">
        {label}
        {required ? <span className="ml-0.5 text-rose-500">*</span> : null}
      </span>
      <input
        className="input"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

interface TextAreaProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}

export function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  hint,
}: TextAreaProps) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <textarea
        className="textarea"
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint ? (
        <span className="mt-1 block text-xs text-slate-400 dark:text-slate-500">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

interface ItemToolbarProps {
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
  index: number;
  total: number;
  labels: { up: string; down: string; remove: string };
}

export function ItemToolbar({
  onUp,
  onDown,
  onRemove,
  index,
  total,
  labels,
}: ItemToolbarProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        className="btn-ghost h-7 w-7 !p-0"
        onClick={onUp}
        disabled={index === 0}
        title={labels.up}
        aria-label={labels.up}
      >
        <ArrowUp size={15} />
      </button>
      <button
        type="button"
        className="btn-ghost h-7 w-7 !p-0"
        onClick={onDown}
        disabled={index === total - 1}
        title={labels.down}
        aria-label={labels.down}
      >
        <ArrowDown size={15} />
      </button>
      <button
        type="button"
        className="btn-ghost h-7 w-7 !p-0 text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
        onClick={onRemove}
        title={labels.remove}
        aria-label={labels.remove}
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

interface SectionCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function SectionCard({
  icon,
  title,
  children,
  defaultOpen = true,
}: SectionCardProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <section className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50"
      >
        <span className="section-title">
          <span className="text-brand-600 dark:text-brand-400">{icon}</span>
          {title}
        </span>
        <span className="text-slate-400 dark:text-slate-500">
          {open ? "–" : "+"}
        </span>
      </button>
      {open ? (
        <div className="animate-fade-in space-y-4 border-t border-slate-100 px-4 py-4 dark:border-slate-800">
          {children}
        </div>
      ) : null}
    </section>
  );
}

interface RepeatBlockProps {
  title: string;
  index: number;
  total: number;
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
  labels: { up: string; down: string; remove: string };
  children: React.ReactNode;
}

export function RepeatBlock({
  title,
  index,
  total,
  onUp,
  onDown,
  onRemove,
  labels,
  children,
}: RepeatBlockProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 dark:border-slate-700 dark:bg-slate-800/40">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {title} #{index + 1}
        </span>
        <ItemToolbar
          onUp={onUp}
          onDown={onDown}
          onRemove={onRemove}
          index={index}
          total={total}
          labels={labels}
        />
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({
  onClick,
  label,
  disabled,
}: {
  onClick: () => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="btn-secondary w-full border-dashed"
    >
      + {label}
    </button>
  );
}
