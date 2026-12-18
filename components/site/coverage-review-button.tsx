import { buttonVariants, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site-data";

interface CoverageReviewButtonProps extends Pick<ButtonProps, "variant" | "size"> {
  children?: React.ReactNode;
  className?: string;
  /** Kept so existing call sites don't change; not used until tracking is added. */
  ctaLocation?: string;
}

/** CTA that sends visitors to the main website's quote/contact page. */
export function CoverageReviewButton({
  children = "Get a Coverage Quote",
  variant = "gold",
  size = "default",
  className,
}: CoverageReviewButtonProps) {
  return (
    <a
      href={SITE.mainContactUrl}
      className={cn(buttonVariants({ variant, size, className }))}
    >
      {children}
    </a>
  );
}
