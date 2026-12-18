"use client";

import { useState } from "react";
import { StaffingDiscoveryModal } from "@/components/site/staffing-discovery-modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface StaffingInquiryButtonProps {
  children?: React.ReactNode;
  variant?: "gold" | "outline" | "link" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  ctaLocation?: string;
}

export function StaffingInquiryButton({
  children = "Build Your Remote Team",
  variant = "gold",
  size = "default",
  className,
  ctaLocation,
}: StaffingInquiryButtonProps) {
  const [open, setOpen] = useState(false);

  function handleOpen() {
    trackEvent("staffing_inquiry_click", { cta_location: ctaLocation ?? "unspecified" });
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
      <StaffingDiscoveryModal
        open={open}
        onClose={() => setOpen(false)}
        ctaLocation={ctaLocation}
      />
    </>
  );
}
