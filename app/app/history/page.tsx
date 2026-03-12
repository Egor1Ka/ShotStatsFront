"use client";

import { Suspense } from "react";
import History from "@/components/History";

export default function HistoryPage() {
  return (
    <Suspense>
      <History />
    </Suspense>
  );
}
