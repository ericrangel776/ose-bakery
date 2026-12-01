// Home page (prototype `nu`). A server component that composes the sections;
// the interactive ones are client components under src/components/home/.

import AllergySection from "@/components/home/AllergySection";
import BestSellers from "@/components/home/BestSellers";
import BoxBand from "@/components/home/BoxBand";
import Catering from "@/components/home/Catering";
import Hero from "@/components/home/Hero";
import Recipes from "@/components/home/Recipes";
import Ticker from "@/components/home/Ticker";
import WhatWeBake from "@/components/home/WhatWeBake";

export default function HomePage() {
  return (
    <main className="home">
      <Hero />
      <Ticker />
      <WhatWeBake />
      <BestSellers />
      <BoxBand />
      <AllergySection />
      <Catering />
      <Recipes />
    </main>
  );
}
