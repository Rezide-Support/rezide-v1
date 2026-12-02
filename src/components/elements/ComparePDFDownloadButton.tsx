import React, { useState } from "react";
import { Button } from "../ui/button";

interface ComparePDFDownloadButtonProps {
  ids?: string[];
  text?: string;
  downloadingText?: string;
}

const ComparePDFDownloadButton = ({
  ids,
  text,
  downloadingText = "Downloading...",
}: ComparePDFDownloadButtonProps) => {
  const [downloading, setDownloading] = useState(false);

  //download
  const handleDownload = async () => {
    if (ids && ids.length > 0) {
      setDownloading(true);
      const url =
        "https://api.rezide.in/v1/admin/Inventory/project/download-comparison-report-pdf";
      const filename = "Rezide Comparison Report.pdf";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectIds: ids,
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
  return (
    <>
      <Button onClick={() => handleDownload()} disabled={downloading}>
        {downloading ? downloadingText : text}
      </Button>
    </>
  );
};

export default ComparePDFDownloadButton;
