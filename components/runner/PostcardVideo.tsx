'use client';

import { PostcardList } from '@database/podcast';
import VideoList from './VideoList';
import EmptyState from './EmptyState';
import { Podcast } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface PromoVideoProps {
  postcardIds: string[];
}

export default function PodcastVideo({ postcardIds }: PromoVideoProps) {
  const t = useTranslations('runnerDetail');
  // 处理视频数据
  const videos = postcardIds
    .map((id) => PostcardList.find((p) => p.id === id))
    .filter((postcard) => !!postcard)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <div className="mt-8 space-y-4 w-full overflow-hidden">
      <h2 className="text-2xl font-medium text-[var(--foreground)]">{t('podcast')}</h2>
      {videos.length ? (
        <VideoList videos={videos} />
      ) : (
        <EmptyState Icon={Podcast} message={t('comingSoon')} />
      )}
    </div>
  );
}
