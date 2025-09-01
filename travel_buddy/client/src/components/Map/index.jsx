import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const defaultCenter = [48.8566, 2.3522]; // fallback

const Map = ({ activities = [], center, onActivityClick, height = "400px" }) => {
    const [selectedActivity, setSelectedActivity] = useState(null);

    // Ensure lat/lng are numbers
    const sanitizedActivities = activities
        .filter((a) => a.location?.lat && a.location?.lng)
        .map((a) => ({
            ...a,
            location: {
                lat: Number(a.location.lat),
                lng: Number(a.location.lng),
                address: a.location.address,
            },
        }));

    const mapCenter =
        center ||
        (sanitizedActivities.length > 0
            ? [
                sanitizedActivities[0].location.lat,
                sanitizedActivities[0].location.lng,
            ]
            : defaultCenter);

    return (
        <div style={{ height, width: "100%" }}>
            <MapContainer
                center={mapCenter}
                zoom={sanitizedActivities.length === 1 ? 15 : 10}
                style={{ height, width: "100%" }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                />

                {sanitizedActivities.map((activity) => (
                    <Marker
                        key={activity._id}
                        position={[activity.location.lat, activity.location.lng]}
                        eventHandlers={{
                            click: () => {
                                setSelectedActivity(activity);
                                onActivityClick?.(activity);
                            },
                        }}
                    />
                ))}

                {selectedActivity && (
                    <Popup
                        position={[
                            selectedActivity.location.lat,
                            selectedActivity.location.lng,
                        ]}
                        onClose={() => setSelectedActivity(null)}
                    >
                        <div>
                            <h3 className="font-semibold">{selectedActivity.title}</h3>
                            <p className="text-sm">
                                {selectedActivity.description?.slice(0, 100)}...
                            </p>
                            <p className="text-xs text-gray-500">
                                📍 {selectedActivity.location.address} • 👥{" "}
                                {selectedActivity.participants?.length || 0}/
                                {selectedActivity.participantLimit || "∞"}
                            </p>
                        </div>
                    </Popup>
                )}
            </MapContainer>
        </div>
    );
};

export default Map;
