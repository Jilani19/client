"use client";

import dynamic from "next/dynamic";
import React from "react";
import styles from "./CompanyMap.module.css";

// Next.js dynamic import to disable SSR for Leaflet
const MapWithNoSSR = dynamic(() => import("./CompanyMapLeaflet"), {
  ssr: false,
  loading: () => (
    <div className={styles.mapLoadingState}>
      <div className={styles.spinner}></div>
      <p>Loading interactive map...</p>
    </div>
  )
});

export function CompanyMap({ companies }: { companies: any[] }) {
  if (!companies || companies.length === 0) {
    return (
      <div className={styles.emptyMap}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
        <h3>No locations found</h3>
        <p>Try adjusting your search or filters to see companies on the map.</p>
      </div>
    );
  }

  return (
    <div className={styles.mapContainer}>
      <MapWithNoSSR companies={companies} />
    </div>
  );
}
