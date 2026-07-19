"use client";

import React, { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export function DownloadPDFButton({ companyName }: { companyName: string }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const input = document.body; // or a specific report div id like document.getElementById('report-container')
      const canvas = await html2canvas(input, { scale: 1 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${companyName}_Intelligence_Report.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button 
      onClick={generatePDF} 
      disabled={isGenerating}
      style={{
        backgroundColor: "transparent",
        color: "white",
        border: "1px solid rgba(255, 255, 255, 0.4)",
        borderRadius: "6px",
        padding: "8px 16px",
        fontWeight: 500,
        fontSize: "0.875rem",
        cursor: isGenerating ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        gap: "6px"
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      {isGenerating ? "Generating..." : "Download Profile"}
    </button>
  );
}
