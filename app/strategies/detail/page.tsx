"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { StrategyDetailPage } from "../strategy-detail-page";

export default function StrategyDetailRoute() {
  return (
    <Suspense fallback={null}>
      <StrategyDetailContent />
    </Suspense>
  );
}

function StrategyDetailContent() {
  const searchParams = useSearchParams();
  return <StrategyDetailPage id={searchParams.get("id") ?? ""} />;
}
