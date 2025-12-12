import React, { useState } from "react";
import PropertyCard from "./PropertyCard";

export default function Home({ properties, favorites, setFavorites }) {
  const [search, setSearch] = useState("");

  // Filter properties based on search
  const filteredCards = properties.filter(card =>
    card.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 className="text-center font-bold text-3xl p-5 mb-6 underline">
        Welcome to the Home Page
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search properties..."
          className="border p-3 w-1/2 rounded-lg shadow-sm"
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6">
        {filteredCards.length === 0 ? (
          <p className="text-center text-gray-500 col-span-3">
            No properties found.
          </p>
        ) : (
          filteredCards.map(item => (

            <PropertyCard
              key={item.id}
              id={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
              location={item.location}
              favorites={favorites}
              setFavorites={setFavorites}
            />

          ))
        )}
      </div>
    </>
  );
}
