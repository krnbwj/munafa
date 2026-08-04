import { Hero } from "../components/Hero";
import { SiteNav } from "../components/SiteNav";
import { HowItWorks } from "../components/HowItWorks";
import { Quickstart } from "../components/Quickstart";
import { Skills } from "../components/Skills";
import { CodeSample } from "../components/CodeSample";
import { Channels } from "../components/Channels";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <main>
      <SiteNav />
      <Hero />
      <HowItWorks />
      <Quickstart />
      <Skills />
      <CodeSample />
      <Channels />
      <Footer />
    </main>
  );
}
