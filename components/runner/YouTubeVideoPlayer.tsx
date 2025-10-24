import { Loader2 } from 'lucide-react';
import { useState } from 'react';

interface YouTubeVideoPlayerProps {
  videoId: string;
  className?: string;
}

export default function YouTubeVideoPlayer({ videoId, className = '' }: YouTubeVideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`flex-shrink-0 w-[280px] sm:w-[320px] md:w-[400px] ${className}`}>
      <div className="aspect-video w-full rounded-lg overflow-hidden relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
          </div>
        )}
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
          className={isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}
        />
      </div>
    </div>
  );
}
