"use client";

import { useState } from "react";
import { StorageDiscoveryModal } from "@/components/site/storage-discovery-modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface StorageDiscoveryButtonProps {
  children?: React.ReactNode;
  variant?: "gold" | "outline" | "link" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  ctaLocation?: string;
}

export function StorageDiscoveryButton({
  children = "Book a Discovery Call",
  variant = "gold",
  size = "default",
  className,
  ctaLocation,
}: StorageDiscoveryButtonProps) {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    trackEvent("storage_discovery_click", { cta_location: ctaLocation ?? "unspecified" });
    setOpen(true);
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={cn(className)}
        onClick={handleOpen}
      >
        {children}
      </Button>
      <StorageDiscoveryModal
        open={open}
        onClose={() => setOpen(false)}
        ctaLocation={ctaLocation}
      />
    </>
  );
}
