import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RevealScope } from "@/components/motion/reveal-scope";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { SelectedWork } from "@/components/sections/selected-work";
import { EngineeringProcess } from "@/components/sections/engineering-process";
import { Journey } from "@/components/sections/journey";
import { Manifesto } from "@/components/sections/manifesto";
import { Playground } from "@/components/sections/playground";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <RevealScope>
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Capabilities />
          <SelectedWork />
          <EngineeringProcess />
          <Journey />
          <Manifesto />
          <Playground />
          <Contact />
        </main>
        <SiteFooter />
      </RevealScope>
    </>
  );
}
