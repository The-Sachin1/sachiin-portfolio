import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Projects } from "@/components/site/projects";
import { Services } from "@/components/site/services";
import { Stack } from "@/components/site/stack";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
