"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { InsightDetail } from "./insight-detail";

export default function InsightDetailRoute() {
  return (
    <Suspense fallback={null}>
      <InsightDetailContent />
    </Suspense>
  );
}

function InsightDetailContent() {
  const searchParams = useSearchParams();
  return (
    <InsightDetail
      title={searchParams.get("title") ?? ""}
      summary={searchParams.get("summary") ?? ""}
      source={searchParams.get("source") ?? ""}
      publishedAt={searchParams.get("published_at") ?? ""}
      image={searchParams.get("image") ?? ""}
    />
  );
}
