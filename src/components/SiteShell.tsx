import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_8%,rgba(0,130,202,0.1)_0%,transparent_55%),radial-gradient(ellipse_at_88%_12%,rgba(255,121,0,0.08)_0%,transparent_50%),radial-gradient(ellipse_at_80%_90%,rgba(77,194,71,0.07)_0%,transparent_45%)]"
      />
      <Header />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
