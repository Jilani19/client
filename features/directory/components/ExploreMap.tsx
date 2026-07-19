"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import "leaflet/dist/leaflet.css";

// Fix Leaflet marker icons in Next.js
import L from "leaflet";
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Facility {
  id: string;
  name: string;
  country?: string;
  city?: string;
}

interface ExploreMapProps {
  facilities: Facility[];
}

export function ExploreMap({ facilities }: ExploreMapProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return <div>Loading Map...</div>;

  // Simple geocoding mock for positions based on country for demo purposes, 
  // since real lat/lng isn't currently in the DB.
  const getCoordinates = (country?: string): [number, number] => {
    switch (country) {
      case "United States": return [37.0902, -95.7129];
      case "Germany": return [51.1657, 10.4515];
      case "Switzerland": return [46.8182, 8.2275];
      case "France": return [46.2276, 2.2137];
      default: return [20, 0];
    }
  };

  return (
    <div style={{ height: "300px", width: "100%", borderRadius: "8px", overflow: "hidden", zIndex: 1 }}>
      <MapContainer center={[30, 0]} zoom={1.5} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={50}
        >
          {facilities.map((f, i) => {
            const coords = getCoordinates(f.country);
            coords[0] += (Math.random() - 0.5) * 5;
            coords[1] += (Math.random() - 0.5) * 5;
            
            return (
              <Marker key={f.id || i} position={coords}>
                <Popup>
                  <strong>{f.name}</strong><br />
                  {f.city ? `${f.city}, ` : ''}{f.country}
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
