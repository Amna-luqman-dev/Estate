import { Link } from "react-router-dom";

export default function PropertyCard({ property, favorites, setFavorites }) {
  const isFav = favorites.some((item) => item.id === property.id);

  const toggleFavorite = () => {
    if (isFav) {
      setFavorites(favorites.filter((item) => item.id !== property.id));
    } else {
      setFavorites([...favorites, property]);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl relative">
      <img
        src={property.image}
        alt={property.title}
        className="h-48 w-full object-cover rounded-lg mb-3"
      />
      <button
        onClick={toggleFavorite}
        className={`absolute top-3 right-3 text-xl p-2 rounded-full ${
          isFav ? "bg-red-600 text-white" : "bg-gray-200"
        }`}
      >
        ♥
      </button>
      <h2 className="text-xl font-semibold">{property.title}</h2>
      <p className="text-gray-600">{property.location}</p>
      <p className="text-blue-600 font-bold mt-2">{property.price}</p>
      <Link
        to={`/property/${property.id}`}
        className="text-sm text-gray-500 underline mt-2 block"
      >
        View Details
      </Link>
    </div>
  );
}
