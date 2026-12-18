"use client";

import { useState } from "react";
import { TravelDiscoveryModal, type TravelServiceKey } from "@/components/site/travel-discovery-modal";

interface TravelDiscoveryCtaProps {
  service: TravelServiceKey;
  label: string;
  className: string;
  ctaLocation?: string;
}

export function TravelDiscoveryCta({ service, label, className, ctaLocation }: TravelDiscoveryCtaProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {label}
      </button>
      <TravelDiscoveryModal
        open={open}
        onClose={() => setOpen(false)}
        service={service}
        ctaLocation={ctaLocation}
      />
    </>
  );
}
