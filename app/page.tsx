import { Dining } from "@/components/Dining";
import { Experiences } from "@/components/Experiences";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Motion } from "@/components/Motion";
import { Pool } from "@/components/Pool";
import { Rooms } from "@/components/Rooms";
import { Spa } from "@/components/Spa";
import { Visit } from "@/components/Visit";
import { Weddings } from "@/components/Weddings";
import { BOOK, SITE } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org", "@type": "Resort", name: "Padma Resort Ubud", url: SITE, image: `${SITE}/images/content/pru-og-pool.webp`,
  telephone: "+62 361 301 1111", numberOfRooms: 149,
  address: { "@type": "PostalAddress", streetAddress: "Banjar Carik, Desa Puhu", addressLocality: "Payangan, Ubud", addressRegion: "Bali", postalCode: "80572", addressCountry: "ID" },
  potentialAction: { "@type": "ReserveAction", target: BOOK },
};

export default function Page() {
  return (
    <>
      <a className="skip" href="#pool">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Pool />
        <Rooms />
        <Dining />
        <Spa />
        <Experiences />
        <Weddings />
        <Visit />
      </main>
      <Motion />
      <Intro />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
