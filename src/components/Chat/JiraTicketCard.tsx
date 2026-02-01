import { ExternalLink, Ticket } from 'lucide-react';
import { JiraTicket } from '@/types/chat.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface JiraTicketCardProps {
  ticket: JiraTicket;
}

export const JiraTicketCard = ({ ticket }: JiraTicketCardProps) => {
  const priorityColors = {
    Low: 'text-gray-600 bg-gray-100',
    Medium: 'text-blue-600 bg-blue-100',
    High: 'text-orange-600 bg-orange-100',
    Critical: 'text-red-600 bg-red-100',
  };

  const statusEmoji: Record<string, string> = {
    Open: '🟢',
    'In Progress': '🟡',
    'In Review': '🔵',
    Done: '✅',
    Closed: '⚫',
  };

  const handleOpenJira = () => {
    window.open(ticket.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="border-l-4 border-l-primary-500 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2 flex-1">
          <Ticket className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-sm font-semibold text-primary-600">
                {ticket.id}
              </span>
              <button
                onClick={handleOpenJira}
                className="text-gray-500 hover:text-primary-500 transition-colors"
                aria-label={`Open ${ticket.id} in Jira`}
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
            <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
              {ticket.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="flex items-center gap-1">
                <span aria-label="Status">{statusEmoji[ticket.status] || '⚪'}</span>
                <span className="text-gray-700">{ticket.status}</span>
              </span>
              <span className="text-gray-300">•</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded-full text-xs font-medium',
                  priorityColors[ticket.priority]
                )}
              >
                {ticket.priority}
              </span>
              {ticket.assignee && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-700">
                    Assignee: <span className="font-medium">{ticket.assignee}</span>
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
