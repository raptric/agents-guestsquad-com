"use client";

import { useState } from "react";
import { RestaurantDiscoveryModal } from "@/components/site/restaurant-discovery-modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface RestaurantDiscoveryButtonProps {
  children?: React.ReactNode;
  variant?: "gold" | "outline" | "link" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  ctaLocation?: string;
}

export function RestaurantDiscoveryButton({
  children = "Book a Discovery Call",
  variant = "gold",
  size = "default",
  className,
  ctaLocation,
}: RestaurantDiscoveryButtonProps) {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    trackEvent("restaurant_discovery_click", { cta_location: ctaLocation ?? "unspecified" });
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
      <RestaurantDiscoveryModal
        open={open}
        onClose={() => setOpen(false)}
        ctaLocation={ctaLocation}
      />
    </>
  );
}
