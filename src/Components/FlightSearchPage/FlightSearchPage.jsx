import { useState } from "react";
import FlightSearchForm from "../FlightSearchForm/FlightSearchForm";
import { FlightDetailsModal } from "../FlightDetailsModal/FlightDetailsModal";

export default function FlightSearchPage() {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modal state
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = async (formData) => {
    setLoading(true);
    setError(null);
    setSearchResults([]);

    const payload = {
      ...formData,
      from: formData.from.toUpperCase(),
      to: formData.to.toUpperCase(),
      travelClass: formData.travelClass,
    };

    try {
      const res = await fetch("https://air-go-server.vercel.app/api/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(
          errData.errors?.map((e) => e.detail).join(", ") ||
            "Failed to fetch flights"
        );
      }

      const data = await res.json();
      setSearchResults(data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Open modal
  function openModal(flight) {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  }

  // Close modal
  function closeModal() {
    setSelectedFlight(null);
    setIsModalOpen(false);
  }

  return (
    <div className="container mx-auto px-3 md:px-8 lg:px-12 xl:px-16 2xl:px-24 p-6">
      <h1 className="text-3xl font-bold mb-6">Search Flights on AirGo</h1>

      <FlightSearchForm onSearch={handleSearch} />

      {loading && <p className="mt-4 text-blue-500">Loading flights...</p>}

      {error && <p className="mt-4 text-red-600">Error: {error}</p>}

      {searchResults.length > 0 && (
        <div className="mt-20 space-y-4">
          {searchResults.map((flight, index) => (
            <div
              key={flight.id || index}
              className="p-4 border border-gray-200 rounded-lg shadow cursor-pointer hover:bg-gray-50 transition"
              onClick={() => openModal(flight)}
            >
              <h2 className="text-lg font-semibold">
                {flight.validatingAirlineCodes?.join(", ") || "Airline"}
              </h2>
              <p>
                From:{" "}
                {flight.itineraries[0]?.segments[0]?.departure.iataCode ||
                  "N/A"}{" "}
                → To:{" "}
                {flight.itineraries[0]?.segments[
                  flight.itineraries[0].segments.length - 1
                ]?.arrival.iataCode || "N/A"}
              </p>
              <p>
                Departure:{" "}
                {flight.itineraries[0]?.segments[0]?.departure.at.substring(
                  0,
                  10
                )}
              </p>
              <p className="font-bold text-[#111]">
                Price: {flight.price?.total || "N/A"}{" "}
                {flight.price?.currency || ""}
              </p>
            </div>
          ))}
        </div>
      )}


      {/* Modal */}
      <FlightDetailsModal
        isOpen={isModalOpen}
        onClose={closeModal}
        flight={selectedFlight}
      />
    </div>
  );
}
