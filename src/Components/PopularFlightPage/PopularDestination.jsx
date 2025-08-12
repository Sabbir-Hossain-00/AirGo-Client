import React, { useEffect, useState } from "react";

export const PopularDestination = () => {
  const [destinations, setDestinations] = useState([]);
  const [cityMap, setCityMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch cityToIata.json once on mount
  useEffect(() => {
    fetch("/city.json")
      .then((res) => res.json())
      .then((data) => setCityMap(data))
      .catch(() => setCityMap({}));
  }, []);

  // Fetch popular destinations from backend
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          "https://air-go-server.vercel.app/api/popular-destinations?originCityCode=MAD&period=2017-08"
        );
        if (!res.ok) throw new Error("Failed to fetch popular destinations");
        const data = await res.json();
        setDestinations(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
console.log(cityMap["NYC"])
  return (
    <section className="mt-8 container mx-auto px-3 md:px-8 lg:px-12 xl:px-16 2xl:px-24 mb-10">
      <h2 className="text-2xl font-bold mb-6">Popular Destinations</h2>

      {loading && <p>Loading popular destinations...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}

      {!loading && !error && destinations.length === 0 && (
        <p>No popular destinations found.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {destinations.map((item) => (
          <div
            key={item.destination}
            className="p-4 bg-white rounded-lg shadow-md text-center"
          >
            <p className="text-lg font-semibold">
              {cityMap[item.destination] || item.destination}
            </p>
            <p className="text-gray-600 text-sm mt-1">
              Travelers: {item.analytics?.travelers?.score || 0}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
