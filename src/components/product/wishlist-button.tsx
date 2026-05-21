"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function WishlistButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setLiked((v) => !v)}
      aria-pressed={liked}
      className={cn(
        "grid h-13 w-13 shrink-0 place-items-center rounded-full border transition-colors",
        liked ? "border-accent bg-accent-soft text-accent" : "border-line bg-white text-muted hover:border-accent hover:text-accent",
      )}
      aria-label="お気に入りに追加"
    >
      <Heart size={22} className={cn(liked && "fill-accent")} />
    </button>
  );
}
