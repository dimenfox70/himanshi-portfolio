"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DeleteButton({
  action,
  label = "Delete this item?",
  size = "icon",
}: {
  action: () => Promise<{ error?: string }>;
  label?: string;
  size?: "icon" | "sm";
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="ghost"
      size={size}
      disabled={pending}
      onClick={() => {
        if (!confirm(label)) return;
        start(async () => {
          const res = await action();
          if (res?.error) alert(res.error);
          else router.refresh();
        });
      }}
    >
      <Trash2 className="size-4 text-[var(--color-danger)]" />
      {size === "sm" && "Delete"}
    </Button>
  );
}
