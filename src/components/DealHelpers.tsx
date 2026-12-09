import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  RefreshCw,
  XCircle,
  Ban,
  ArrowLeftRight,
} from 'lucide-react';
import { DealType, OfferStatus } from '../types/uniconnect';

export function formatDealTypeLabel(dealType: DealType): string {
  switch (dealType) {
    case 'skill-swap':
      return 'Skill Swap';
    case 'paid':
      return 'Paid Service';
    case 'money-plus-skill':
      return 'Money + Skill';
    case 'custom':
      return 'Custom Deal';
  }
}

export function formatDealSummary(
  dealType: DealType,
  priceAmount: number | null,
  skillWanted?: string
): string {
  if (dealType === 'skill-swap') {
    return skillWanted ? `Swap for ${skillWanted}` : 'Direct Skill Swap ($0)';
  }
  if (dealType === 'paid') {
    return priceAmount !== null ? `$${priceAmount} / session` : 'Paid Service';
  }
  if (dealType === 'money-plus-skill') {
    return `$${priceAmount ?? 0} + ${skillWanted || 'Peer Skill'}`;
  }
  return skillWanted
    ? `Custom (${skillWanted}${priceAmount ? ` or $${priceAmount}` : ''})`
    : 'Flexible Custom Terms';
}

export const OfferStatusBadge: React.FC<{ status: OfferStatus }> = ({ status }) => {
  const config: Record<
    OfferStatus,
    { label: string; textClass: string; icon: React.ReactNode }
  > = {
    pending: {
      label: 'Pending Review',
      textClass: 'text-amber-700',
      icon: <Clock className="w-3.5 h-3.5 shrink-0" />,
    },
    accepted: {
      label: 'Accepted',
      textClass: 'text-emerald-700',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
    rejected: {
      label: 'Declined',
      textClass: 'text-rose-700',
      icon: <XCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    countered: {
      label: 'Counter-Offer',
      textClass: 'text-indigo-700',
      icon: <RefreshCw className="w-3.5 h-3.5 shrink-0" />,
    },
    cancelled: {
      label: 'Cancelled',
      textClass: 'text-slate-500',
      icon: <Ban className="w-3.5 h-3.5 shrink-0" />,
    },
    completed: {
      label: 'Completed',
      textClass: 'text-blue-700',
      icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    },
  };

  const current = config[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${current.textClass}`}>
      {current.icon}
      <span>{current.label}</span>
    </span>
  );
};

interface CampusImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const CampusImage: React.FC<CampusImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'UniConnect Campus',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-indigo-50/60 to-blue-50 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center mb-2 text-indigo-700">
          <GraduationCap className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-slate-700">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const PageHeader: React.FC<{
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}> = ({ title, subtitle, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
        {title}
      </h1>
      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
        {subtitle}
      </p>
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export const DealIcon: React.FC<{ dealType: DealType; className?: string }> = ({
  dealType,
  className = 'w-4 h-4',
}) => {
  if (dealType === 'skill-swap') return <ArrowLeftRight className={className} />;
  return <RefreshCw className={className} />;
};
