"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import UrgencyBanner from "@/components/UrgencyBanner";
import CreatorValue from "@/components/CreatorValue";
import HowItWorks from "@/components/HowItWorks";
import Momentum from "@/components/Momentum";
import BrandSection from "@/components/BrandSection";
import CreatorWaitlist from "@/components/CreatorWaitlist";
import BrandForm from "@/components/BrandForm";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import WaitlistModal from "@/components/WaitlistModal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  function openModal() {
    setModalOpen(true);
  }

  return (
    <>
      <Header onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <UrgencyBanner />
        <CreatorValue />
        <HowItWorks />
        <Momentum onOpenModal={openModal} />
        <BrandSection />
        <CreatorWaitlist onOpenModal={openModal} />
        <BrandForm />
        <FinalCTA onOpenModal={openModal} />
      </main>
      <Footer />
      <StickyMobileCTA onOpenModal={openModal} />
      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
