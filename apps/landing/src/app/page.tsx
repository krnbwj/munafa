import { Hero } from "../components/Hero";
import { SiteNav } from "../components/SiteNav";
import { HowItWorks } from "../components/HowItWorks";
import { CodeSample } from "../components/CodeSample";
import { Channels } from "../components/Channels";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <main>
      <SiteNav />
      <Hero />
      <HowItWorks />
      <CodeSample />
      <Channels />
      <Footer />
    </main>
  );
}
