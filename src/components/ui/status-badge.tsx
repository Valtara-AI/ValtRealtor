"use client";

import { Badge } from './badge';
import { cn } from './utils';

interface StatusBadgeProps {
  status: 'paid' | 'unpaid' | 'overdue' | 'pending' | 'approved' | 'rejected' | 'maintenance' | 'completed';
  className?: string;
}

const statusConfig = {
  paid: {
    label: 'Paid',
    className: 'bg-success text-success-foreground border-success/20',
  },
  unpaid: {
    label: 'Unpaid',
    className: 'bg-muted text-muted-foreground border-border',
  },
  overdue: {
    label: 'Overdue',
    className: 'bg-destructive text-destructive-foreground border-destructive/20',
  },
  pending: {
    label: 'Pending',
    className: 'bg-warning text-warning-foreground border-warning/20',
  },
  approved: {
    label: 'Approved',
    className: 'bg-success text-success-foreground border-success/20',
  },
  rejected: {
    label: 'Rejected',
    className: 'bg-destructive text-destructive-foreground border-destructive/20',
  },
  maintenance: {
    label: 'In Progress',
    className: 'bg-warning text-warning-foreground border-warning/20',
  },
  completed: {
    label: 'Completed',
    className: 'bg-success text-success-foreground border-success/20',
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge 
      variant="secondary" 
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  );
}