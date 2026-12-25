import { QuoteDetail } from "./quote-detail";

type QuoteDetailSearchParams = {
  name?: string;
  logo?: string;
  type?: string;
  diff?: string;
  rate?: string;
  is_deal?: string;
  is_rise?: string;
};

type QuoteDetailPageProps = {
  params: Promise<{ code: string }>;
  searchParams: Promise<QuoteDetailSearchParams>;
};

export default async function QuoteDetailPage({
  params,
  searchParams,
}: QuoteDetailPageProps) {
  const [{ code }, query] = await Promise.all([params, searchParams]);
  const name = query.name || code;
  const parsedRise =
    query.is_rise !== undefined && query.is_rise !== ""
      ? Number(query.is_rise)
      : Number.NaN;

  return (
    <QuoteDetail
      code={code}
      name={name}
      quote={{
        logo: query.logo || null,
        typeName: query.type || null,
        diff: query.diff ?? null,
        rate: query.rate ?? null,
        isDeal: query.is_deal === "1",
        isRise: Number.isFinite(parsedRise) ? parsedRise : null,
      }}
    />
  );
}
