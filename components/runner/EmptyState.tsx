import { Video } from 'lucide-react';

interface EmptyStateProps {
  message: string;
  Icon?: React.ElementType;
}

export default function EmptyState({ message, Icon = Video }: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <Icon className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-500" />
        <p className="text-base font-medium text-gray-500 dark:text-gray-400 tracking-wider">
          {message}
        </p>
      </div>
    </div>
  );
}
