import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AiRouterAdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
