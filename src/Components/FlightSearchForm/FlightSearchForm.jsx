import { useState } from "react";
import { AirportAutocomplete } from "../AirportAutocomplete/AirportAutocomplete";
import { FiSearch, FiUsers, FiRepeat, FiMapPin } from "react-icons/fi";

export default function FlightSearchForm({ onSearch }) {
  const [formData, setFormData] = useState({
    tripType: "roundtrip",
    from: "DAC",
    to: "",
    departure: "",
    returnDate: "",
    passengers: 1,
    travelClass: "ECONOMY",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAirportChange = (field, code) => {
    setFormData((prev) => ({
      ...prev,
      [field]: code,
    }));
  };

  // Swap from and to airports
  const swapAirports = () => {
    setFormData((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 flex flex-col  gap-3 relative pb-20"
    >
      {/* Left top row: trip type, passengers, class */}
      <div className="flex items-center flex-col md:flex-row space-x-4 mb-3 md:mb-0">
        <select
          name="tripType"
          value={formData.tripType}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 text-sm cursor-pointer border-none hover:bg-gray-100"
        >
          <option value="roundtrip">Round trip</option>
          <option value="oneway">One way</option>
        </select>

        <div className="relative">
          <FiUsers className="absolute left-2 top-2 text-gray-500 " />
          <input
            type="number"
            name="passengers"
            min="1"
            value={formData.passengers}
            onChange={handleChange}
            className="pl-7 border border-none rounded w-16 p-2 text-sm hover:bg-gray-100"
            aria-label="Passengers"
          />
        </div>

        <select
          name="travelClass"
          value={formData.travelClass}
          onChange={handleChange}
          className="border  rounded px-3 py-2 text-sm cursor-pointer border-none hover:bg-gray-100"
        >
          <option value="ECONOMY">Economy</option>
          <option value="PREMIUM_ECONOMY">Premium Economy</option>
          <option value="BUSINESS">Business</option>
          <option value="FIRST">First</option>
        </select>
      </div>

      {/* From input */}
      <div className=" flex gap-2 md:flex-row flex-col justify-center items-center">
        <div className="flex items-center md:w-1/2 w-full gap-2">
          <div className="flex flex-col w-full relative bg-white rounded-md">
            <label
              htmlFor="from"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              From
            </label>
            <AirportAutocomplete
              id="from"
              placeholder="From"
              defaultCity={{ city: "Dhaka", code: "DAC" }}
              onSelect={(code) => handleAirportChange("from", code)}
              value={formData.from}
              className="w-full rounded border border-transparent focus:outline-none focus:border-[#b8c0ff] focus:border-2"
            />
          </div>

          {/* Swap icon */}
          <button
            type="button"
            onClick={swapAirports}
            className="bg-gray-100 rounded-full w-10 h-10 p-3 mt-5 shadow-md flex items-center justify-center"
            aria-label="Swap airports"
          >
            <FiRepeat className="text-gray-600" size={16} />
          </button>

          <div className="flex flex-col w-full relative bg-white rounded-md">
            <label
              htmlFor="to"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              To
            </label>
            <AirportAutocomplete
              id="to"
              placeholder="Where to?"
              onSelect={(code) => handleAirportChange("to", code)}
              value={formData.to}
              className="w-full rounded border border-transparent focus:outline-none focus:border-[#b8c0ff] focus:border-2"
            />
          </div>
        </div>

        <div className="flex md:w-1/2 w-full flex-col md:flex-row gap-2">
          <div className="flex flex-col w-full">
            <label
              htmlFor="departure"
              className="mb-1 text-sm font-medium text-gray-700"
            >
              Departure Date
            </label>
            <input
              id="departure"
              type="date"
              name="departure"
              value={formData.departure}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md py-3.5 px-4 text-sm bg-gray-100 hover:bg-gray-200 focus:outline-none focus:border-[#b8c0ff] focus:border-2"
              placeholder="Departure"
            />
          </div>

          {formData.tripType === "roundtrip" && (
            <div className="flex flex-col w-full">
              <label
                htmlFor="returnDate"
                className="mb-1 text-sm font-medium text-gray-700"
              >
                Return Date
              </label>
              <input
                id="returnDate"
                type="date"
                name="returnDate"
                value={formData.returnDate}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md py-3.5 px-4 text-sm bg-gray-100 hover:bg-gray-200 focus:outline-none focus:border-[#b8c0ff] focus:border-2"
                placeholder="Return"
                required={formData.tripType === "roundtrip"}
              />
            </div>
          )}
        </div>

        {/* Search button */}
        <button
          type="submit"
          className="absolute -bottom-6 left-[47%] bg-[#b8c0ff]  rounded-full md:py-3 md:px-5 py-3 px-3 shadow-lg flex items-center md:space-x-2"
          aria-label="Search Flights"
        >
          <FiSearch size={18} />
          <span className="hidden md:inline-block font-semibold">Explore</span>
        </button>
      </div>
    </form>
  );
}
