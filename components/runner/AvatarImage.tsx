import Image from 'next/image';

interface AvatarImageProps {
  runnerId: string;
  runnerName: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

export default function AvatarImage({
  runnerId,
  runnerName,
  width = 600,
  height = 600,
  className = 'w-full h-full object-cover',
  priority = false,
}: AvatarImageProps) {
  return (
    <Image
      src={`/runner/${runnerId}/avatar.jpg`}
      alt={runnerName}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
