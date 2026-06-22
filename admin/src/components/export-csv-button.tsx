"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toCsv } from "@/lib/utils";

export function ExportCsvButton({
  rows,
  columns,
  filename = "export.csv",
}: {
  rows: Record<string, unknown>[];
  columns: string[];
  filename?: string;
}) {
  const download = () => {
    const csv = toCsv(rows, columns);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Button variant="outline" onClick={download} disabled={!rows.length}>
      <Download className="size-4" /> Export CSV
    </Button>
  );
}
