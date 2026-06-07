export type StatusValue =
  | 'Active' | 'Approved' | 'Completed' | 'Verified' | 'Enrolled' | 'Certified'
  | 'Pending' | 'In Review' | 'Submitted' | 'Processing' | 'In Progress' | 'Awaiting Review'
  | 'Referred' | 'Scheduled' | 'Assigned' | 'Forwarded'
  | 'Closed' | 'Expired' | 'Withdrawn' | 'Cancelled' | 'Archived'
  | 'Draft'
  | 'Denied' | 'Not Selected' | 'Rejected' | 'Error' | 'Suspended' | 'Revoked';

const STATUS_CLASS_MAP: Record<StatusValue, string> = {
  Active: 'usa-tag--status-success',
  Approved: 'usa-tag--status-success',
  Completed: 'usa-tag--status-success',
  Verified: 'usa-tag--status-success',
  Enrolled: 'usa-tag--status-success',
  Certified: 'usa-tag--status-success',
  Pending: 'usa-tag--status-warning',
  'In Review': 'usa-tag--status-warning',
  Submitted: 'usa-tag--status-warning',
  Processing: 'usa-tag--status-warning',
  'In Progress': 'usa-tag--status-warning',
  'Awaiting Review': 'usa-tag--status-warning',
  Referred: 'usa-tag--status-info',
  Scheduled: 'usa-tag--status-info',
  Assigned: 'usa-tag--status-info',
  Forwarded: 'usa-tag--status-info',
  Closed: 'usa-tag--status-inactive',
  Expired: 'usa-tag--status-inactive',
  Withdrawn: 'usa-tag--status-inactive',
  Cancelled: 'usa-tag--status-inactive',
  Archived: 'usa-tag--status-inactive',
  Draft: 'usa-tag--status-draft',
  Denied: 'usa-tag--status-error',
  'Not Selected': 'usa-tag--status-error',
  Rejected: 'usa-tag--status-error',
  Error: 'usa-tag--status-error',
  Suspended: 'usa-tag--status-error',
  Revoked: 'usa-tag--status-error',
};

export interface StatusBadgeProps {
  status: StatusValue;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusBadge({ status, size, className }: StatusBadgeProps) {
  const colorClass = STATUS_CLASS_MAP[status];

  if (!colorClass) {
    // eslint-disable-next-line no-console
    console.warn(`[StatusBadge] Unknown status value: "${status}". Falling back to inactive styling.`);
  }

  const classes = [
    'usa-tag',
    colorClass ?? 'usa-tag--status-inactive',
    size === 'sm' ? 'usa-tag--sm' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <span className="usa-sr-only">Status: </span>
      {status}
    </span>
  );
}
