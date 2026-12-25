"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { QuoteDetail } from "./quote-detail";

export default function QuoteDetailRoute() {
  return (
    <Suspense fallback={null}>
      <QuoteDetailContent />
    </Suspense>
  );
}

function QuoteDetailContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") ?? "";
  const name = searchParams.get("name") || code;
  const parsedRise = Number(searchParams.get("is_rise"));

  return (
    <QuoteDetail
      code={code}
      name={name}
      quote={{
        logo: searchParams.get("logo") || null,
        typeName: searchParams.get("type") || null,
        diff: searchParams.get("diff"),
        rate: searchParams.get("rate"),
        isDeal: searchParams.get("is_deal") === "1",
        isRise: Number.isFinite(parsedRise) ? parsedRise : null,
      }}
    />
  );
}
