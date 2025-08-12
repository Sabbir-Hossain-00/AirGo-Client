import { useEffect, useState } from "react";

export const FlightDetailsModal = ({ isOpen, onClose, flight }) => {
  const [airlinesMap, setAirlinesMap] = useState({});

  // Load airlines.json once when modal opens
  useEffect(() => {
    if (isOpen) {
      fetch("/airlines.json")
        .then((res) => res.json())
        .then(setAirlinesMap)
        .catch((err) => {
          console.error("Failed to load airlines.json", err);
          setAirlinesMap({});
        });
    }
  }, [isOpen]);

  if (!isOpen || !flight) return null;

  // Normalize validatingAirlineCodes to array
  let codes = [];
  if (Array.isArray(flight.validatingAirlineCodes)) {
    codes = flight.validatingAirlineCodes;
  } else if (typeof flight.validatingAirlineCodes === "string") {
    codes = flight.validatingAirlineCodes.split(",").map((c) => c.trim());
  }

  // Map codes to full names, fallback to code if name not found
  const airlineNames = codes
    .map((code) => airlinesMap[code] || code)
    .join(", ");

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center items-center z-50"
        onClick={onClose} // close modal when clicking backdrop
      >
        {/* Modal content */}
        <div
          className="bg-white rounded-lg p-6 max-w-lg w-full relative shadow-lg"
          onClick={(e) => e.stopPropagation()} // prevent modal close on content click
        >
          <button
            onClick={onClose}
            className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 text-xl font-bold"
            aria-label="Close modal"
          >
            ×
          </button>

          <h2 className="text-2xl font-bold mb-4">Flight Details</h2>

          <p>
            <strong>Airline:</strong> {airlineNames || "N/A"}
          </p>
          <p>
            <strong>From:</strong>{" "}
            {flight.itineraries[0]?.segments[0]?.departure.iataCode || "N/A"}
            {" → "}
            <strong>To:</strong>{" "}
            {flight.itineraries[0]?.segments.slice(-1)[0]?.arrival.iataCode ||
              "N/A"}
          </p>
          <p>
            <strong>Departure:</strong>{" "}
            {flight.itineraries[0]?.segments[0]?.departure.at || "N/A"}
          </p>
          <p>
            <strong>Arrival:</strong>{" "}
            {flight.itineraries[0]?.segments.slice(-1)[0]?.arrival.at || "N/A"}
          </p>
          <p className="font-bold mt-2">
            Price: {flight.price?.total || "N/A"} {flight.price?.currency || ""}
          </p>

          {/* Book a Flight button */}
          <button
            onClick={() => alert("Booking flow coming soon!")}
            className="mt-6 w-full bg-[#b8c0ff] font-semibold py-3 rounded-md transition"
          >
            Book a Flight
          </button>
        </div>
      </div>
    </>
  );
};
