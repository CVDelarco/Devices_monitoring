"use client";

import SlideToggle from "./SlideToggle.jsx";
import React from "react"; // Explicitly import React for TSX

// Define the interface for the component's props
interface SlideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleEditMode: () => void;
  isEditModeEnabled: boolean;
  
  // NEW: Props for the view toggle feature
  onViewToggle: () => void;
  isUntrackedViewActive: boolean;
}

// Apply the interface to the component's parameters
export default function SlideMenu({
  isOpen,
  onClose,
  onToggleEditMode,
  isEditModeEnabled,
  onViewToggle,
  isUntrackedViewActive,
}: SlideMenuProps) {
  return (
    <>
      {/* 1. Backdrop (Overlay) - Only rendered when open */}
      {isOpen && (
        <div
          // Added bg-black/50 for a semi-transparent dark overlay effect
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
          onClick={onClose}
        ></div>
      )}

      {/* 2. Side Panel - Needs the absolute highest z-index */}
      <div
        className={`fixed inset-y-0 right-0 h-full w-64 bg-gray-900 shadow-2xl z-[999] transition-transform duration-300 ease-in-out transform overflow-y-auto
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-4 flex flex-col h-full">
          <div className="flex justify-between items-center pb-4 border-b border-gray-700">
            <h2 className="text-xl font-bold text-white">Menu Options</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition"
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="mt-6 space-y-2">
            <SlideToggle label={"Sound"} />
            <SlideToggle label={"Email"} />
            
            {/* Edit Mode Button */}
            <button
              onClick={onToggleEditMode}
              className={`w-full text-left p-2 rounded transition 
                  ${
                    isEditModeEnabled
                      ? "bg-green-600 text-white hover:bg-green-700" 
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
            >
              Edit Mode: <span className="font-bold">{isEditModeEnabled ? "ON" : "OFF"}</span>
            </button>
            
            
            <button
              onClick={onViewToggle} // Attached the handler from Home.tsx
              className="block w-full text-left p-2 rounded text-gray-300 hover:bg-gray-700 transition"
            >
              {isUntrackedViewActive ? (
                "Show Monitored Devices"
              ) : (
                "Show Hidden Devices"
              )}
            </button>
          </nav>
        </div>
      </div>
    </>
  );
}