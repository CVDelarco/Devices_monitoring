import React, {useState} from "react";

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const Password = "0240";

export default function SecurityModal({
  isOpen,
  onClose,
  onSuccess,
}: SecurityModalProps) {
  const [Password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (Password === Password) {
      onSuccess();
    } else {
      setError("Incorrect Password. Please try again.");
      setPassword("");
    }
  };
  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-70 z-[1000] flex items-center justify-center">
      {/* Modal Box */}
      <div className="bg-white p-6 rounded-lg shadow-xl w-80">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Enter the pin
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter 4-digit code"
            maxLength={4}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-center text-xl tracking-widest text-black"
            required
            autoFocus
          />

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <div className="flex justify-end space-x-3 mt-5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            
            <button 
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition"
            >
              Verify
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
