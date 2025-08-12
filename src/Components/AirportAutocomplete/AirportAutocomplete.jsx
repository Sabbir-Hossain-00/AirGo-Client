import { useEffect, useState } from "react";
import { FiMapPin } from "react-icons/fi";

export const AirportAutocomplete = ({ onSelect, placeholder, defaultCity }) => {
  const [query, setQuery] = useState(
    defaultCity ? `${defaultCity.city} (${defaultCity.code})` : ""
  );
  const [airports, setAirports] = useState([]);
  const [cityMap, setCityMap] = useState({});
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    fetch("/cityToIata.json")
      .then((res) => res.json())
      .then((data) => {
        setCityMap(data);

        if (defaultCity && data[defaultCity.city.toLowerCase()]) {
          onSelect(data[defaultCity.city.toLowerCase()]);
        }
      })
      .catch((err) => console.error("Error loading cityToIata.json", err));
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setAirports([]);
      return;
    }

    const matches = Object.entries(cityMap)
      .filter(([city]) => city.toLowerCase().includes(query.toLowerCase()))
      .map(([city, code]) => ({
        iataCode: code,
        city: city.replace(/_/g, " "),
        name: `${city.replace(/_/g, " ")} Airport`,
      }));

    setAirports(matches);
    setShowDropdown(true);
  }, [query, cityMap]);

  const handleSelect = (airport) => {
    setQuery(`${airport.city} (${airport.iataCode})`);
    setShowDropdown(false);
    onSelect(airport.iataCode);
  };

  return (
    <div className="relative w-full flex items-center">
      <FiMapPin className=" absolute left-2 text-gray-500 mr-2" />
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full pl-7 px-4 py-3 rounded border-gray-300 focus:outline-[#b8c0ff] focus:border-[#b8c0ff] border bg-gray-100 hover:bg-gray-200 "
      />

      {showDropdown && airports.length > 0 && (
        <ul className="absolute bg-white border rounded w-full max-h-48 overflow-auto z-10">
          {airports.map((airport) => (
            <li
              key={airport.iataCode}
              className="p-2 cursor-pointer hover:bg-gray-100"
              onClick={() => handleSelect(airport)}
            >
              {airport.city} ({airport.iataCode}) - {airport.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
