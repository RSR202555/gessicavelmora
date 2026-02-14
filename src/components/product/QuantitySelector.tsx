"use client";

import { Button } from "@/components/ui/Button";

export function QuantitySelector({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 p-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Diminuir quantidade"
      >
        -
      </Button>
      <div className="min-w-10 text-center text-sm font-semibold text-white">
        {value}
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar quantidade"
      >
        +
      </Button>
    </div>
  );
}
