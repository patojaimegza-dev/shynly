"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Extras from "@/components/Extras";
import ServiceAreas from "@/components/ServiceAreas";
import CleanerCTA from "@/components/CleanerCTA";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Nav onBook={() => setModalOpen(true)} />
      <main>
        <Hero onBook={() => setModalOpen(true)} />
        <TrustBar />
        <HowItWorks />
        <Services />
        <Pricing />
        <Extras />
        <ServiceAreas onContact={() => setModalOpen(true)} />
        <CleanerCTA />
      </main>
      <Footer />
      <BookingModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
