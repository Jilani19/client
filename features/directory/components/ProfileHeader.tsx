"use client";

import React from "react";
import Link from "next/link";
import styles from "./ProfileHeader.module.css";

export function ProfileHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.searchContainer}>
        <span className={styles.searchIcon}>🔍</span>
        <input 
          type="text" 
          placeholder="Search companies, drugs, trials, targets..." 
          className={styles.searchInput} 
        />
        <span className={styles.shortcutKey}>⌘K</span>
      </div>
      
      <div className={styles.actions}>
        <button className={styles.iconBtn}>🔔</button>
        <button className={styles.iconBtn}>🔖</button>
        <button className={styles.iconBtn}>🌙</button>
        <div className={styles.avatar}>AD</div>
      </div>
    </header>
  );
}
