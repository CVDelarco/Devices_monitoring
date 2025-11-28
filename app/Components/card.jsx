import React, { useState } from "react";
import { PencilIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

export default function InfoCard({ title, subtitle, type, isUntracked, isEditModeEnabled }) {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditClick = () => {
    if (isEditModeEnabled) {
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const cardBgClass = isUntracked ? "bg-yellow-400" : "bg-green-400";
  const shadowClass = isUntracked ? "shadow-yellow-300" : "shadow-green-300";
  const iconTextColorClass = isUntracked ? "text-yellow-600" : "text-green-600";

  return (
    <>
      <div className={`relative w-full h-24 rounded-lg overflow-hidden shadow-md ${cardBgClass} ${shadowClass}`}>
        <div className="flex items-center justify-between w-full h-full p-4">
          <div className="flex flex-col justify-center">
            <h3 className="text-black text-sm font-semibold tracking-wider">
              {title}
            </h3>
            {subtitle && (
              <p className="text-black text-xs mt-0.5">{subtitle}</p>
            )}
          </div>
          {isEditModeEnabled && (
          <div className="flex flex-col space-y-1 pl-1">
            <button
              className={`bg-white ${iconTextColorClass} px-2 py-1 rounded-md shadow-sm hover:bg-gray-100 transition duration-150`}
              aria-label="Edit Card"
            >
              <PencilIcon className="h-5 w-5" />
            </button>
            <button
              className={`bg-white ${iconTextColorClass} px-2 py-1 rounded-md shadow-sm hover:bg-gray-100 transition duration-150`}
              aria-label="Toggle Visibility"
            >
              <EyeSlashIcon className="h-5 w-5" />
            </button>
          </div>
          )}
        </div>
      </div>

      {/* // Re-enable this when CardEditModal is correctly implemented and props passed
      {isModalOpen && (
        <CardEditModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSave}
          initialData={{ title, subtitle, type }}
        />
      )} 
      */}
    </>
  );
}
