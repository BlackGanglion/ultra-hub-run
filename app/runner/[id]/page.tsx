import RunnerDetail from '@/components/runner/detail';

export default async function RunnerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RunnerDetail id={id} /> 
}
