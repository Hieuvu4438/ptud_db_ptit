import { ExternalLink, Globe, Layers } from 'lucide-react';
import type { QuestionBankId, QuestionSource } from '../types/quiz';

interface BankBadgeProps {
  bankId: QuestionBankId;
}

export function BankBadge({ bankId }: BankBadgeProps) {
  if (bankId === 'official-sources') {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-[var(--info-border)] bg-[var(--info-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--info)]">
        <Globe className="h-3 w-3" aria-hidden="true" />
        <span>Nguồn chính thống</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded border border-[var(--border-default)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
      <Layers className="h-3 w-3" aria-hidden="true" />
      <span>Bộ PTIT</span>
    </span>
  );
}

interface SourceCitationBoxProps {
  source: QuestionSource;
}

export function SourceCitationBox({ source }: SourceCitationBoxProps) {
  const safeHref = /^https:\/\//i.test(source.url) ? source.url : undefined;

  return (
    <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-3.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Globe className="h-3.5 w-3.5 text-[var(--info)]" aria-hidden="true" />
            <span>Nguồn kiểm chứng</span>
          </span>
          <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
            {source.license}
          </span>
        </div>

        {safeHref && (
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[var(--info)] hover:underline"
          >
            <span>Mở tài liệu gốc</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>

      <p className="mt-1.5 font-medium text-[var(--text-primary)]">{source.name}</p>

      {source.originalQuestion && (
        <p className="mt-1.5 border-l-2 border-[var(--border-strong)] pl-2.5 italic leading-relaxed text-[var(--text-secondary)]">
          Original: “{source.originalQuestion}”
        </p>
      )}
    </div>
  );
}
