"use client";

import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** モックのカート追加ボタン。押すと一時的に「追加しました」表示に切り替わる。 */
export function AddToCart({
  size = "sm",
  block = false,
  label = "カートに追加",
  disabled = false,
}: {
  size?: "sm" | "md" | "lg";
  block?: boolean;
  label?: string;
  disabled?: boolean;
}) {
  const [added, setAdded] = useState(false);

  return (
    <Button
      type="button"
      size={size}
      variant={added ? "dark" : "primary"}
      disabled={disabled}
      className={cn(block && "w-full")}
      onClick={() => {
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1800);
      }}
      aria-live="polite"
    >
      {added ? (
        <>
          <Check size={size === "lg" ? 20 : 16} />
          追加しました
        </>
      ) : (
        <>
          <ShoppingCart size={size === "lg" ? 20 : 16} />
          {label}
        </>
      )}
    </Button>
  );
}
