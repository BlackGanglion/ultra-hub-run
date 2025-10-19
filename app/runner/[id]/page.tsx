import { notFound } from 'next/navigation';
import RunnerDetail from '@/components/runner/detail';
import { runnerList as runners } from '@database/runner';

export default async function RunnerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // Check if runner exists
  const runner = runners.find((r) => r.id === id);
  if (!runner) {
    notFound();
  }

  return <RunnerDetail id={id} />
}
