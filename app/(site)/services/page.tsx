import { ServiceList, ServicesIntro } from "@/components/services/service-list";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Section } from "@/components/ui/section";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Services",
  description:
    "AI agents, AI automations, vibe-coded prototypes turned into production apps, and custom web, mobile, and desktop software.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <Section background="white">
        <ServiceList />
      </Section>
      <CtaBanner
        headline="Have a process to automate or a prototype to ship?"
        subtext="Tell us what you're working with, and we'll tell you the fastest path to production."
      />
    </>
  );
}
