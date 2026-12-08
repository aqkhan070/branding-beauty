import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll, scrollToId } from "@/components/case/SmoothScroll";
import { Hero } from "@/components/case/Hero";
import { Ecosystem } from "@/components/case/Ecosystem";
import { BookingJourney } from "@/components/case/BookingJourney";
import { Notifications } from "@/components/case/Notifications";
import { MultiSalon } from "@/components/case/MultiSalon";
import { Integrations } from "@/components/case/Integrations";
import { Showcase } from "@/components/case/Showcase";
import { Finale } from "@/components/case/Finale";
import { BookSection } from "@/components/book/BookSection";
import { WhatsAppFab } from "@/components/case/WhatsAppFab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beauty Hub" },
      { name: "description", content: "Case study: a multi-salon beauty ecosystem with mobile app, web app, admin panel and customer services, all in sync." },
      { property: "og:title", content: "Beauty, Connected Beautifully — Case Study" },
      { property: "og:description", content: "How we built a connected multi-salon booking and management ecosystem." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <SmoothScroll />
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5">
        <img
          src="/images/logo/BeautyHub-logo.png"
          alt="Beauty Hub"
          className="h-[42px] w-auto object-contain"
        />
        <nav className="type-nav glass absolute left-1/2 hidden -translate-x-1/2 gap-6 rounded-full px-5 py-2 md:flex">
          {([["ecosystem", "Ecosystem"], ["journey", "Journey"]] as const).map(([id, l]) => <button key={id} onClick={() => scrollToId(id)} className="hover:text-rose">{l}</button>)}
        </nav>
      </header>
      <Hero />
      <Ecosystem />
      <BookingJourney />
      <Notifications />
      <MultiSalon />
      <Integrations />
      <Showcase />
      <Finale />
      <BookSection />
      <WhatsAppFab />
    </main>
  );
}
