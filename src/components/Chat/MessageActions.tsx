import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Edit, Copy, Trash2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface MessageActionsProps {
  onEdit?: () => void;
  onCopy: () => void;
  onDelete: () => void;
  onRegenerate?: () => void;
  isUserMessage: boolean;
}

export const MessageActions = ({
  onEdit,
  onCopy,
  onDelete,
  onRegenerate,
  isUserMessage,
}: MessageActionsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCopy = () => {
    onCopy();
    setIsOpen(false);
  };

  const handleEdit = () => {
    onEdit?.();
    setIsOpen(false);
  };

  const handleDelete = () => {
    onDelete();
    setIsOpen(false);
  };

  const handleRegenerate = () => {
    onRegenerate?.();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Message actions"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <MoreVertical className="w-4 h-4" />
      </Button>

      {isOpen && (
        <div
          className={cn(
            'absolute top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10 min-w-[140px]',
            isUserMessage ? 'right-0' : 'left-0'
          )}
          role="menu"
        >
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            role="menuitem"
          >
            <Copy className="w-4 h-4" />
            <span>Copy</span>
          </button>

          {isUserMessage && onEdit && (
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              role="menuitem"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
          )}

          {!isUserMessage && onRegenerate && (
            <button
              onClick={handleRegenerate}
              className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              role="menuitem"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
          )}

          <button
            onClick={handleDelete}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
            role="menuitem"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
};
