import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(37,99,235,0.07)_0%,transparent_55%),radial-gradient(ellipse_at_90%_90%,rgba(37,99,235,0.05)_0%,transparent_50%)]"
      />
      <Header />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
