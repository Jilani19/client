"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { buildCompanyStats } from "@/src/lib/companyStats";
import L from "leaflet";
import styles from "./CompanyMap.module.css";
import { useRouter } from "next/navigation";

// Fix Leaflet's default icon path issues with Next.js
const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// A component to automatically fit bounds to markers
function BoundsFitter({ bounds }: { bounds: L.LatLngBounds }) {
  const map = useMap();
  useEffect(() => {
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [bounds, map]);
  return null;
}

export default function CompanyMapLeaflet({ companies }: { companies: any[] }) {
  const router = useRouter();
  
  // Synthesize geo-coordinates for the map based on the mock headquarters string 
  // since actual lat/lng wasn't natively hydrated in the backend DB yet.
  // We'll generate deterministic pseudo-random coords to demonstrate clustering.
  const markers = companies.map((c, i) => {
      // Compute stats once per company
      const stats = buildCompanyStats(c);
      // Generate deterministic lat/long based on company ID/name to simulate global spread
      const seed = c.legalName?.charCodeAt(0) ?? 0 + (c.legalName?.charCodeAt(c.legalName.length - 1) ?? 0);
      const lat = 35 + (seed % 20) - 10; // Around US / EU latitudes
      const lng = -90 + (seed % 100) - 10;
      
      return {
        id: c.id,
        lat,
        lng,
        company: c,
        stats
      };
    });

  const bounds = L.latLngBounds(markers.map(m => [m.lat, m.lng]));

  return (
    <MapContainer 
      center={[39.8283, -98.5795]} 
      zoom={4} 
      scrollWheelZoom={true} 
      style={{ height: "100%", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {markers.length > 0 && <BoundsFitter bounds={bounds} />}
      
      {markers.map(marker => (
        <Marker key={marker.id} position={[marker.lat, marker.lng]} icon={customIcon}>
          <Popup className={styles.customPopup}>
            <div className={styles.popupContent}>
              <div className={styles.popupHeader}>
                <div className={styles.popupLogo}>{marker.company.legalName.charAt(0).toUpperCase()}</div>
                <div>
                  <h4 className={styles.popupTitle}>{marker.company.legalName}</h4>
                  {marker.company.industry && <div className={styles.popupCategory}>{marker.company.industry}</div>}
                </div>
              </div>
              <div className={styles.popupStats}>
                <div><strong>{marker.stats.products || 0}</strong> Products</div>
                <div><strong>{marker.stats.clinicalTrials || 0}</strong> Trials</div>
              </div>
              <button 
                className={styles.popupBtn}
                onClick={() => window.open(`/directory/${marker.company.slug}`, '_blank')}
              >
                View Profile
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
