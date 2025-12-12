import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Pages/Home";
import PropertyDetails from "./Pages/PropertyDetails";
import Favorites from "./Pages/Favorites";
import Contact from "./Pages/Contact";

const propertiesData = [
  {
    id: 1,
    title: "Luxury House",
    price: "PKR 25,00,000",
    location: "Faisalabad",
    description: "A beautiful luxury house with modern amenities and garden.",
    image: "https://images.pexels.com/photos/29887340/pexels-photo-29887340.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    title: "Modern Apartment",
    price: "PKR 15,00,000",
    location: "Lahore",
    description: "Spacious apartment with excellent connectivity and modern design.",
    image: "https://images.pexels.com/photos/7045701/pexels-photo-7045701.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    title: "Cozy Residence",
    price: "PKR 40,00,000",
    location: "Islamabad",
    description: "A cozy residence perfect for families with garden and garage.",
    image: "https://images.pexels.com/photos/16663133/pexels-photo-16663133.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export default function App() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites"));
    if (saved) setFavorites(saved);
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <Router>
      <Navbar favoritesCount={favorites.length} />
      <Routes>
        <Route path="/" element={<Home properties={propertiesData} favorites={favorites} setFavorites={setFavorites} />} />
        <Route path="/Home" element={<Home properties={propertiesData} favorites={favorites} setFavorites={setFavorites} />} />
        <Route path="/property/:id" element={<PropertyDetails properties={propertiesData} />} />
        <Route path="/Favorites" element={<Favorites favorites={favorites} setFavorites={setFavorites} />} />
        <Route path="/Contact" element={<Contact />} />
        
      </Routes>
    </Router>
  );
}
