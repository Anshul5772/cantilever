import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { MagnifyingGlassIcon, MapPinIcon } from "@heroicons/react/24/outline";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const defaultCenter = [28.6139, 77.209]; // Delhi

const LocationMarker = ({ onLocationSelect }) => {
    useMapEvents({
        click: async (e) => {
            const { lat, lng } = e.latlng;
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
                    {
                        headers: {
                            "User-Agent": "MyReactApp/1.0 (anshul@example.com)", // 👈 use your email/domain
                            Referer: window.location.origin,
                        },
                    }
                );
                const data = await res.json();
                const address = data.display_name || `${lat}, ${lng}`;
                onLocationSelect({
                    coordinates: [lng, lat],
                    address,
                    placeName: address,
                });
            } catch (err) {
                console.error("Reverse geocode failed:", err);
            }
        },
    });
    return null;
};

const LocationPicker = ({ onLocationSelect, selectedLocation }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;
        try {
            const res = await fetch(
                `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
                    searchQuery
                )}&format=json&addressdetails=1&limit=5`,
                {
                    headers: {
                        "User-Agent": "MyReactApp/1.0 (anshul@example.com)", // 👈 REQUIRED
                        Referer: window.location.origin,
                    },
                }
            );
            const data = await res.json();
            setSearchResults(
                data.map((result) => ({
                    coordinates: [parseFloat(result.lon), parseFloat(result.lat)],
                    address: result.display_name,
                    placeName: result.display_name,
                }))
            );
        } catch (err) {
            console.error("Search failed:", err);
        }
    };

    const handleResultClick = (loc) => {
        onLocationSelect(loc);
        setSearchResults([]);
        setSearchQuery(loc.placeName);
    };

    return (
        <div className="space-y-4 relative">
            {/* Search */}
            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search location"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input pl-10"
                    />
                </div>
                <button className="btn btn-primary" type="button" onClick={handleSearch}>
                    Search
                </button>
            </div>

            {/* Results dropdown */}
            {searchResults.length > 0 && (
                <ul className="absolute z-50 bg-white border border-gray-300 w-full max-h-60 overflow-y-auto rounded-md mt-1 shadow-lg">
                    {searchResults.map((res, index) => (
                        <li
                            key={index}
                            onClick={() => handleResultClick(res)}
                            className="p-2 cursor-pointer hover:bg-gray-100 text-sm"
                        >
                            {res.placeName}
                        </li>
                    ))}
                </ul>
            )}

            {/* Selected */}
            {selectedLocation && (
                <div className="bg-green-50 border border-green-200 rounded-md p-3 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <MapPinIcon className="h-4 w-4 text-green-600" />
                        <div>
                            <p className="text-sm font-medium">{selectedLocation.placeName}</p>
                            <p className="text-xs text-green-700">{selectedLocation.address}</p>
                        </div>
                    </div>
                    <button
                        className="text-green-600 hover:text-green-800 text-sm"
                        onClick={() => onLocationSelect(null)}
                    >
                        Clear
                    </button>
                </div>
            )}

            {/* Map */}
            <MapContainer
                center={
                    selectedLocation
                        ? [selectedLocation.coordinates[1], selectedLocation.coordinates[0]]
                        : defaultCenter
                }
                zoom={selectedLocation ? 15 : 10}
                style={{ height: "400px", width: "100%" }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                />
                <LocationMarker onLocationSelect={onLocationSelect} />
                {selectedLocation && (
                    <Marker
                        position={[
                            selectedLocation.coordinates[1],
                            selectedLocation.coordinates[0],
                        ]}
                    />
                )}
            </MapContainer>
        </div>
    );
};

export default LocationPicker;
