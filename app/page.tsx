"use client";

import React, { useState } from "react";
import DevicesHeader from "./Components/header";
import Title from "./Components/title";
import DevicesFooter from "./Components/footer";
import InfoCard from "./Components/card";
import SlideMenu from "./Components/SlideMenu";
import SecurityModal from "./Components/SecurityModal";

interface DashboardCard {
  id: number;
  title: string;
  type: string;
  tracking: string;
  subtitle?: string;
}

const initialDashboardCards: DashboardCard[] = [
  {
    id: 1,
    title: "AGV BUFFER COUNT",
    type: "metric",
    tracking: "agv_buffer_count",
  },
  {
    id: 2,
    title: "ASSEMBLY OVERVIEW",
    type: "dashboard",
    tracking: "assembly_overview",
  },
  {
    id: 3,
    title: "ASSEMBLY OVERVIEW",
    subtitle: "Only Internet Explorer",
    type: "legacy",
    tracking: "assembly_legacy",
  },
  { id: 4, title: "ASSEMBLY PIB", type: "report", tracking: "assembly_pib" },
  {
    id: 5,
    title: "ASSY BUFFER MONITORING",
    type: "monitor",
    tracking: "assy_buffer_mon",
  },
  {
    id: 6,
    title: "BLANK STORAGE OVERVIEW",
    subtitle: "BLANK STORAGE OVERVIEW",
    type: "dashboard",
    tracking: "blank_storage_ov",
  },
  {
    id: 7,
    title: "DEVICES MONITORING",
    subtitle: "Paint Cameras",
    type: "monitor",
    tracking: "devices_mon",
  },
  {
    id: 8,
    title: "DIE REQUEST OVERVIEW",
    type: "report",
    tracking: "die_request_ov",
  },
  {
    id: 9,
    title: "ENGINE FEEDING",
    type: "metric",
    tracking: "engine_feeding",
  },
  { id: 10, title: "ENGINE PIB", type: "report", tracking: "engine_pib" },
  {
    id: 11,
    title: "ENGINE PIB EFFICIENCY",
    type: "metric",
    tracking: "engine_pib_eff",
  },
  {
    id: 12,
    title: "ENGINE PIB_ROTATE",
    subtitle: "PIB AND OVERVIEW",
    type: "report",
    tracking: "engine_pib_rot",
  },
  {
    id: 13,
    title: "FACMON TOOL ROOM / G.A",
    type: "system",
    tracking: "facmon_toolroom",
  },
  { id: 14, title: "HMB G-MES", type: "system", tracking: "hmb_gmes" },
  {
    id: 15,
    title: "HMB G-MES ENGINE PLANT",
    type: "system",
    tracking: "hmb_gmes_engine",
  },
  {
    id: 16,
    title: "PAINT OVERVIEW",
    type: "dashboard",
    tracking: "paint_overview",
  },
  { id: 17, title: "PAINT PIB", type: "report", tracking: "paint_pib" },
  {
    id: 18,
    title: "PAINT STORAGE OVERVIEW",
    subtitle: "Only Internet Explorer",
    type: "legacy",
    tracking: "paint_storage_ov",
  },
  {
    id: 19,
    title: "PMES DASHBOARD",
    type: "dashboard",
    tracking: "pmes_dashboard",
  },
  {
    id: 20,
    title: "PRESS COIL OVERVIEW",
    subtitle: "PRESS COIL OVERVIEW",
    type: "report",
    tracking: "press_coil_ov",
  },
  {
    id: 21,
    title: "AGV BUFFER COUNT",
    type: "metric",
    tracking: "agv_buffer_count",
  },
  {
    id: 22,
    title: "ASSEMBLY OVERVIEW",
    type: "dashboard",
    tracking: "assembly_overview",
  },
  {
    id: 23,
    title: "ASSEMBLY OVERVIEW",
    subtitle: "Only Internet Explorer",
    type: "legacy",
    tracking: "assembly_legacy",
  },
  { id: 24, title: "ASSEMBLY PIB", type: "report", tracking: "assembly_pib" },
  {
    id: 25,
    title: "ASSY BUFFER MONITORING",
    type: "monitor",
    tracking: "assy_buffer_mon",
  },
  {
    id: 26,
    title: "BLANK STORAGE OVERVIEW",
    subtitle: "BLANK STORAGE OVERVIEW",
    type: "dashboard",
    tracking: "blank_storage_ov",
  },
  {
    id: 27,
    title: "DEVICES MONITORING",
    subtitle: "Paint Cameras",
    type: "monitor",
    tracking: "devices_mon",
  },
  {
    id: 28,
    title: "DIE REQUEST OVERVIEW",
    type: "report",
    tracking: "die_request_ov",
  },
  {
    id: 29,
    title: "ENGINE FEEDING",
    type: "metric",
    tracking: "engine_feeding",
  },
  { id: 30, title: "ENGINE PIB", type: "report", tracking: "engine_pib" },
  {
    id: 31,
    title: "ENGINE PIB EFFICIENCY",
    type: "metric",
    tracking: "engine_pib_eff",
  },
  {
    id: 32,
    title: "ENGINE PIB_ROTATE",
    subtitle: "PIB AND OVERVIEW",
    type: "report",
    tracking: "engine_pib_rot",
  },
  {
    id: 33,
    title: "FACMON TOOL ROOM / G.A",
    type: "system",
    tracking: "facmon_toolroom",
  },
  { id: 34, title: "HMB G-MES", type: "system", tracking: "hmb_gmes" },
  {
    id: 35,
    title: "HMB G-MES ENGINE PLANT",
    type: "system",
    tracking: "hmb_gmes_engine",
  },
  {
    id: 36,
    title: "PAINT OVERVIEW",
    type: "dashboard",
    tracking: "paint_overview",
  },
  { id: 37, title: "PAINT PIB", type: "report", tracking: "paint_pib" },
  {
    id: 38,
    title: "PAINT STORAGE OVERVIEW",
    subtitle: "Only Internet Explorer",
    type: "legacy",
    tracking: "paint_storage_ov",
  },
  {
    id: 39,
    title: "PMES DASHBOARD",
    type: "dashboard",
    tracking: "pmes_dashboard",
  },
  {
    id: 40,
    title: "PRESS COIL OVERVIEW",
    subtitle: "PRESS COIL OVERVIEW",
    type: "report",
    tracking: "press_coil_ov",
  },
];

const untrackedDashboardCards: DashboardCard[] = [
  {
    id: 101,
    title: "STORAGE BAY A",
    type: "system",
    tracking: "storage_bay_a",
  },
  {
    id: 102,
    title: "QUALITY CHECK 1",
    type: "monitor",
    tracking: "qc_check_1",
  },
  { id: 103, title: "ROBOTIC ARM 3", type: "metric", tracking: "arm_3_status" },
];

export default function Home() {
  // Slide menu state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Edit mode state
  const [isEditModeEnabled, setIsEditModeEnabled] = useState(false);

  //Show untracked cards
  const [showUntracked, setShowUntracked] = useState(false);

  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };
  const closeMenu = () => setIsMenuOpen(false);

  const handleToggleEditMode = () => {
    if (isEditModeEnabled) {
      // If ON, disable it immediately
      setIsEditModeEnabled(false);
    } else {
      // If OFF, open the security gate modal
      setIsSecurityModalOpen(true);
    }
    closeMenu(); // Close the slide menu regardless
  };

  const handleSecuritySuccess = () => {
    setIsEditModeEnabled(true);
    setIsSecurityModalOpen(false);
  };

  const handleSecurityClose = () => {
    setIsSecurityModalOpen(false); // Close the modal without enabling Edit Mode
  };

  const handleViewToggle = () => {
    setShowUntracked((prev) => !prev);
    closeMenu();
  };

  const cardsToRender = showUntracked
    ? untrackedDashboardCards
    : initialDashboardCards;

  const pageTitle = showUntracked ? "Hidden devices:" : "Monitored devices:";

  return (
    <div className="flex flex-col">
      <DevicesHeader onMenuToggle={toggleMenu} />
      <main className="flex-grow pt-3 pb-6 overflow-y-auto w-full">
        <div className="text-center">
          <Title currentViewTitle={pageTitle} />
        </div>
        <div className="p-2 sm:p-8 mx-auto w-full max-w-7xl">
          <div
            className="grid gap-4 
                        grid-cols-2   /* Default to 2 columns */
                        sm:grid-cols-3 /* 3 columns on small/medium screens */
                        md:grid-cols-3 /* 4 columns on medium screens */
                        lg:grid-cols-4 /* 5 columns on large screens */
                        xl:grid-cols-5 /* 6 columns on extra large screens */
                        "
          >
            {cardsToRender.map((card) => (
              <InfoCard
                key={card.id}
                title={card.title}
                subtitle={card.subtitle}
                type={card.type}
                isUntracked={showUntracked}
                isEditModeEnabled={isEditModeEnabled}
              />
            ))}
          </div>
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 z-10">
                <DevicesFooter />
      </footer>
            {/* Slide Menu is rendered outside the main layout flow */}
      <SlideMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        onToggleEditMode={handleToggleEditMode}
        isEditModeEnabled={isEditModeEnabled}
        onViewToggle={handleViewToggle}
        isUntrackedViewActive={showUntracked}
      />
      {isSecurityModalOpen && (
        <SecurityModal
          isOpen={isSecurityModalOpen}
          onClose={handleSecurityClose}
          onSuccess={handleSecuritySuccess}
        />
      )}
    </div>
  );
}
