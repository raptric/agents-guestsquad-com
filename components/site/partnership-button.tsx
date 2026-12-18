"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PartnershipModal } from "@/components/site/partnership-modal";

export function PartnershipButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold-dark px-5 py-2.5 text-sm font-semibold text-paper transition-opacity hover:opacity-90"
      >
        Become a Technology Partner
        <ArrowRight className="h-4 w-4" />
      </button>
      <PartnershipModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
