import React from "react";
import styles from "./TimelineTab.module.css";
import { EmptyStateCard } from "../EmptyStateCard";

export function TimelineTab({ company }: { company: any }) {
  // Merge disparate corporate events into a unified chronological array
  const events: any[] = [];
  
  if (company.foundedYear) {
    events.push({
      id: "founding",
      date: new Date(company.foundedYear, 0, 1),
      type: "Corporate",
      title: "Company Founded",
      description: `Established in ${company.foundedYear}`,
      icon: "🏢"
    });
  }
  
  (company.drugs || []).forEach((d: any) => {
    if (d.initialApprovalDate) {
      events.push({
        id: `drug-${d.id}`,
        date: new Date(d.initialApprovalDate),
        type: "Product Launch",
        title: `FDA Approval: ${d.tradeName || d.genericName}`,
        description: `Approved for therapeutic use.`,
        icon: "💊"
      });
    }
  });

  (company.warningLetters || []).forEach((w: any) => {
    if (w.issueDate) {
      events.push({
        id: `warn-${w.id}`,
        date: new Date(w.issueDate),
        type: "Regulatory",
        title: `${w.agency} Action`,
        description: w.summary || "Regulatory action issued.",
        icon: "⚠️"
      });
    }
  });

  (company.patents || []).forEach((p: any) => {
    if (p.filingDate) {
      events.push({
        id: `pat-${p.id}`,
        date: new Date(p.filingDate),
        type: "Intellectual Property",
        title: `Patent Filed: ${p.patentNumber}`,
        description: p.title,
        icon: "📜"
      });
    }
  });

  if (events.length === 0) {
    return <EmptyStateCard moduleName="Corporate Timeline" sourceAttempt="Historical Datasets" />;
  }

  // Sort descending
  events.sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Corporate Timeline</h2>
        <span className={styles.count}>{events.length} historical events</span>
      </div>
      
      <div className={styles.timeline}>
        {events.map((event, index) => (
          <div key={event.id} className={styles.timelineItem}>
            <div className={styles.timelineLine}>
              <div className={styles.timelineIcon}>{event.icon}</div>
              {index !== events.length - 1 && <div className={styles.lineConnector}></div>}
            </div>
            
            <div className={styles.timelineContent}>
              <div className={styles.dateLabel}>
                {event.date.toISOString().substring(0, 10)}
              </div>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.typeBadge}>{event.type}</div>
                </div>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <p className={styles.description}>{event.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
