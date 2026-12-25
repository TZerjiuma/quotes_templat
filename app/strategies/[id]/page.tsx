import { StrategyDetailPage } from "../strategy-detail-page";

export default async function StrategyRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <StrategyDetailPage id={id} />;
}
