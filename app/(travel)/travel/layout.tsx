import { TravelNav } from "@/components/travel/nav";
import { TravelFooter } from "@/components/travel/footer";

export default function TravelLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TravelNav />
      <main className="flex-1">{children}</main>
      <TravelFooter />
    </>
  );
}
