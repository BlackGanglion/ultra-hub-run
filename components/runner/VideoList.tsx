import YouTubeVideoPlayer from './YouTubeVideoPlayer';

interface Video {
  id: string;
  url: string;
  created_at: string;
}

interface VideoListProps {
  videos: Video[];
}

export default function VideoList({ videos }: VideoListProps) {
  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="max-w-full overflow-x-auto scrollbar-hide">
      <div className="flex gap-4">
        {videos.map((video, index) => {
          const url = video.url;
          // Check if it's a YouTube URL
          const isYouTube = url.includes('youtube.com') || url.includes('youtu.be');

          if (isYouTube) {
            // Extract YouTube video ID
            let videoId = '';
            if (url.includes('youtube.com/watch?v=')) {
              videoId = url.split('watch?v=')[1]?.split('&')[0] || '';
            } else if (url.includes('youtu.be/')) {
              videoId = url.split('youtu.be/')[1]?.split('?')[0] || '';
            } else if (url.includes('youtube.com/embed/')) {
              videoId = url.split('embed/')[1]?.split('?')[0] || '';
            }

            if (videoId) {
              return (
                <YouTubeVideoPlayer
                  key={video.id || index}
                  videoId={videoId}
                />
              );
            }
          }

          return null;
        })}
      </div>
    </div>
  );
}
