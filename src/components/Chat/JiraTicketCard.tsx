import { ExternalLink, Ticket, Percent } from 'lucide-react';
import { TicketInfo } from '@/types/chat.types';
import { Card } from '@/components/ui/Card';
import { cn } from '@/utils/cn';

interface JiraTicketCardProps {
  ticket: TicketInfo;
  showSimilarityScore?: boolean;
}

export const JiraTicketCard = ({ ticket, showSimilarityScore = false }: JiraTicketCardProps) => {
  const priorityColors: Record<string, string> = {
    Low: 'text-gray-600 bg-gray-100',
    Medium: 'text-blue-600 bg-blue-100',
    High: 'text-orange-600 bg-orange-100',
    Critical: 'text-red-600 bg-red-100',
    None: 'text-gray-500 bg-gray-50',
  };

  const statusEmoji: Record<string, string> = {
    'To Do': '🟢',
    'In Progress': '🟡',
    'In Review': '🔵',
    Done: '✅',
    Closed: '⚫',
    Open: '🟢',
  };

  // Construct Jira URL from key (assumes format: PROJECT-NUMBER)
  // You can update this with your actual Jira instance URL
  const jiraBaseUrl = import.meta.env.VITE_JIRA_URL || 'https://your-domain.atlassian.net';
  const ticketUrl = `${jiraBaseUrl}/browse/${ticket.key}`;

  const handleOpenJira = () => {
    window.open(ticketUrl, '_blank', 'noopener,noreferrer');
  };

  // Format similarity score as percentage
  const similarityPercentage = ticket.similarity_score 
    ? Math.round(ticket.similarity_score * 100)
    : null;

  return (
    <Card className="border-l-4 border-l-primary-500 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2 flex-1">
          <Ticket className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-sm font-semibold text-primary-600">
                {ticket.key}
              </span>
              <button
                onClick={handleOpenJira}
                className="text-gray-500 hover:text-primary-500 transition-colors"
                aria-label={`Open ${ticket.key} in Jira`}
                data-testid={`ticket-${ticket.key}-open-button`}
              >
                <ExternalLink className="w-4 h-4" />
              </button>
              {showSimilarityScore && similarityPercentage !== null && (
                <div className="ml-auto flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  <Percent className="w-3 h-3" aria-hidden="true" />
                  <span>{similarityPercentage}% match</span>
                </div>
              )}
            </div>
            <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
              {ticket.summary}
            </h4>
            {ticket.description && (
              <p className="text-sm text-gray-600 mb-2 line-clamp-3">
                {ticket.description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="flex items-center gap-1">
                <span aria-label="Status">{statusEmoji[ticket.status] || '⚪'}</span>
                <span className="text-gray-700">{ticket.status}</span>
              </span>
              <span className="text-gray-300">•</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded-full text-xs font-medium',
                  priorityColors[ticket.priority] || priorityColors.None
                )}
              >
                {ticket.priority}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
