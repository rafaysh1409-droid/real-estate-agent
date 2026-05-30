import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Listings } from "@/components/Listings";
import { AboutAgent } from "@/components/AboutAgent";
import { Testimonial } from "@/components/Testimonial";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "James Willson — Chicago Real Estate Broker" },
      {
        name: "description",
        content:
          "James Willson is a Chicago real estate broker representing buyers, sellers, and renters across Gold Coast, Lincoln Park, and the West Loop.",
      },
      { property: "og:title", content: "James Willson — Chicago Real Estate Broker" },
      {
        property: "og:description",
        content:
          "Buy, sell, and rent Chicago homes with quiet precision. Sixteen years of luxury experience.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Services />
      <Listings />
      <AboutAgent />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}
