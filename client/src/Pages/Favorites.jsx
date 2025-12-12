import React from "react";

export default function Favorites({ favorites, setFavorites }) {
  const removeFav = (id) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center underline mb-6">My Favorites</h1>
      {favorites.length === 0 ? <p className="text-center text-gray-500">No favorites added.</p> :
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map(f => (
            <div key={f.id} className="bg-white shadow-md rounded-lg p-4 relative">
              <img src={f.image} alt={f.title} className="h-48 w-full object-cover rounded-lg mb-3" />
              <h2 className="text-xl font-semibold">{f.title}</h2>
              <p className="text-gray-600">{f.location}</p>
              <p className="text-blue-600 font-bold mt-2">{f.price}</p>
              <button onClick={() => removeFav(f.id)} className="mt-3 w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600">Remove</button>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
