import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ favoritesCount }) {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
      <div className="text-xl font-bold">Estate</div>
      <ul className="flex space-x-6">
        <li><Link to="/home" className="hover:text-gray-200">Home</Link></li>
        <li><Link to="/favorites" className="hover:text-gray-200">Favorites ({favoritesCount})</Link></li>
        <li><Link to="/contact" className="hover:text-gray-200">Contact</Link></li>
      </ul>
    </nav>
  );
}
