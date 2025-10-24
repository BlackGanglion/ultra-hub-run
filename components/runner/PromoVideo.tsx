import { PromoList } from '@database/promo';
import VideoList from './VideoList';
import EmptyState from './EmptyState';

interface PromoVideoProps {
  promoIds: string[];
}

export default function PromoVideo({ promoIds }: PromoVideoProps) {
  // 处理视频数据
  const videos = promoIds
    .map((id) => PromoList.find((p) => p.id === id))
    .filter((promo) => !!promo)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <div className="mt-8 space-y-4 w-full overflow-hidden">
      <h2 className="text-2xl font-medium text-[var(--foreground)]">Promo Videos</h2>
      {videos.length ? <VideoList videos={videos} /> : <EmptyState
        message="Coming Soon"
      />}
    </div>
  );
}
