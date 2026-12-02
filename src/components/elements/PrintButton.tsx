"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";

interface PrintButtonProps {
  text?: string;
  listingIds: string;
}

const PrintButton = ({
  text = "Download PDF",
  listingIds,
}: PrintButtonProps) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (listingIds && listingIds.length > 0) {
      setDownloading(true);
      const url =
        "https://api.rezide.in/v1/admin/inventory/Listing/download-comparison-report-pdf";
      const filename = "Rezide Comparison Report.pdf";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          listingIds: listingIds,
          showImages: true,
        }),
      });

      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDownloading(false);
    }
  };

  return <Button onClick={handleDownload}>{text}</Button>;
};

export default PrintButton;
