"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutVisionMission } from "@/components/AboutVisionMission";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { FractionalCalculator } from "@/components/FractionalCalculator";
import { PeopleLeadership } from "@/components/PeopleLeadership";
import { ContactFooter } from "@/components/ContactFooter";
import { ConsultationModal } from "@/components/ConsultationModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("");

  const openConsultationWithTopic = (topic = "") => {
    setSelectedInterest(topic);
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar onOpenConsultation={() => openConsultationWithTopic("")} />
      <Hero onOpenConsultation={() => openConsultationWithTopic("")} />
      <AboutVisionMission />
      <CapabilitiesSection
        onSelectService={(serviceTitle) =>
          openConsultationWithTopic(serviceTitle)
        }
      />
      <FractionalCalculator
        onRequestProposal={(summary) => openConsultationWithTopic(summary)}
      />
      <PeopleLeadership />
      <ContactFooter
        onOpenConsultation={() => openConsultationWithTopic("")}
      />
      <ConsultationModal
        isOpen={modalOpen}
        initialInterest={selectedInterest}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}
