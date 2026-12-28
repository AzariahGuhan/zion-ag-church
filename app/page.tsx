import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import Welcome from "@/components/Welcome";
import SermonsPreview from "@/components/SermonsPreview";
import HomeCards from "@/components/HomeCards";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HomeHero />
      <Welcome />
      <SermonsPreview />
      <HomeCards />
      <Contact />
    </main>
  );
}