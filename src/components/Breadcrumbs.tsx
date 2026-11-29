import { ChevronRight } from 'lucide-react';
import { UI_COPY, t } from '../data/translations';
import type { Lang } from '../types/bharat';
import { buildPath } from '../utils/routing';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  lang: Lang;
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export function Breadcrumbs({ lang, items, onNavigate }: BreadcrumbsProps) {
  const homePath = buildPath('/', lang);

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
        <li>
          <a
            href={homePath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(homePath);
            }}
            className="hover:text-[#0F2347] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12]"
          >
            {t(UI_COPY.breadcrumbs.home, lang)}
          </a>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {item.to ? (
              <a
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.to!);
                }}
                className="hover:text-[#0F2347] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B12]"
              >
                {item.label}
              </a>
            ) : (
              <span className="font-medium text-[#0F2347]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
