import React from "react";
import { useParams } from "react-router-dom";

export default function PropertyDetails({ properties }) {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) return <p className="p-6 text-center">Property not found.</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{property.title}</h1>
      <img src={property.image} alt={property.title} className="w-full h-64 object-cover rounded-lg mb-4" />
      <p className="text-gray-600 mb-2">Location: {property.location}</p>
      <p className="text-blue-600 font-bold mb-4">Price: {property.price}</p>
      <p className="mb-4">{property.description}</p>
      <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">Contact Owner</button>
    </div>
  );
}
