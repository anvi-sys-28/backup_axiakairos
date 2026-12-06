import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Layers, Search, Sparkles, X } from 'lucide-react';

interface SearchCapability {
  id: number;
  title: string;
  subtitle: string;
  keywords: string[];
}

const CAPABILITIES: SearchCapability[] = [
  {
    id: 1,
    title: 'AI, Blockchain, and IoT Integration',
    subtitle: 'Autonomous agentic workflows, smart contracts & edge telemetry',
    keywords: ['ai', 'blockchain', 'iot', 'agent', 'telemetry', 'erp'],
  },
  {
    id: 2,
    title: 'Application Managed IT Services (AMS)',
    subtitle: '24/7 command centers, AIOps self-healing & SLA governance',
    keywords: ['ams', 'managed', 'support', 'sla', 'sap', 's4hana'],
  },
  {
    id: 3,
    title: 'Business Process Automation',
    subtitle: 'Cognitive document AI, RPA & SAP BTP workflow orchestration',
    keywords: ['rpa', 'automation', 'btp', 'workflow', 'document'],
  },
  {
    id: 4,
    title: 'Cloud Platform Modernization',
    subtitle: 'Multi-cloud landing zones, zero-downtime migration & FinOps',
    keywords: ['cloud', 'aws', 'azure', 'gcp', 'kubernetes', 'finops'],
  },
  {
    id: 5,
    title: 'Data Engineering and Analytics',
    subtitle: 'SAP Datasphere fabric, streaming pipelines & predictive BI',
    keywords: ['data', 'datasphere', 'analytics', 'bi', 'kafka', 'snowflake'],
  },
];

interface GlowingSearchBarProps {
  onSelectService?: (serviceId: number) => void;
  placeholder?: string;
  className?: string;
}

export const GlowingSearchBar: React.FC<GlowingSearchBarProps> = ({
  onSelectService,
  placeholder = 'Search capabilities & services...',
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAPABILITIES;
    return CAPABILITIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const triggerSelect = (serviceId: number) => {
    setIsOpen(false);
    if (onSelectService) {
      onSelectService(serviceId);
      return;
    }
    const finish = (window as any).__finishStatement;
    if (finish) finish();
    setTimeout(() => {
      const target =
        document.getElementById(`dubai-service-${serviceId}`) ||
        document.getElementById('split');
      if (target) {
        const y = target.getBoundingClientRect().top + window.pageYOffset - 120;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 80);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIndex >= 0 && suggestions[selectedIndex]) {
      triggerSelect(suggestions[selectedIndex].id);
      return;
    }
    if (suggestions.length > 0) {
      triggerSelect(suggestions[0].id);
    } else {
      triggerSelect(1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[390px] ${isOpen ? 'z-50' : 'z-20'} ${className}`}
    >
      {/* Outlined Cream/Dark-Stroke Rounded Box with Vertical Line + Right Magnifier Glass */}
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search capabilities and services"
        onClick={() => inputRef.current?.focus()}
        className="flex items-center w-full h-[46px] rounded-[7px] bg-[#FAF4E4] border-[1.8px] border-[#111827] pl-3.5 pr-2 cursor-text shadow-[0_2px_10px_rgba(0,0,0,0.16)] transition-shadow focus-within:ring-2 focus-within:ring-[#1ED196]/60"
      >
        <label htmlFor="nc-outline-search" className="sr-only">
          Search capabilities and services
        </label>
        <input
          ref={inputRef}
          id="nc-outline-search"
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full bg-transparent text-[13.5px] font-medium text-[#111827] placeholder:text-[#374151]/75 focus:outline-none tracking-[-0.01em]"
        />

        {query && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="p-1 rounded text-[#374151] hover:text-[#111827] transition-colors shrink-0 mr-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Vertical Line Directly in Front of Magnifying Glass */}
        <span
          aria-hidden="true"
          className="h-[22px] w-[1.5px] bg-[#111827]/35 mx-2 shrink-0"
        />

        {/* Right-Side Magnifying Glass Submit Button */}
        <button
          type="submit"
          aria-label="Search"
          title="Search capabilities & services"
          className="p-1.5 rounded text-[#111827] hover:text-[#073B3A] transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none shrink-0"
        >
          <Search className="w-[17px] h-[17px] stroke-[2.25]" />
        </button>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-lg bg-[#FAF4E4] border-[1.5px] border-[#111827] shadow-[0_18px_40px_rgba(0,0,0,0.35)] overflow-hidden py-1 text-left">
          <div className="px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#073B3A] border-b border-[#111827]/15 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-3 h-3" />
              {query.trim() ? 'Matching Capabilities' : 'Core Enterprise Services'}
            </span>
            <span className="text-[10px] text-[#374151]/70">Enter</span>
          </div>

          {suggestions.length > 0 ? (
            <ul role="listbox" className="max-h-[250px] overflow-y-auto divide-y divide-[#111827]/10">
              {suggestions.map((item, idx) => (
                <li
                  key={item.id}
                  role="option"
                  aria-selected={idx === selectedIndex}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    triggerSelect(item.id);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3.5 py-2 flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                    idx === selectedIndex
                      ? 'bg-[#073B3A]/10 text-[#073B3A]'
                      : 'hover:bg-[#073B3A]/[0.06] text-[#111827]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#073B3A] shrink-0" />
                      <span className="text-[12.5px] font-semibold truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] truncate mt-0.5 pl-5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#073B3A] shrink-0" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-3.5 py-2.5 text-xs text-[#475569]">
              No matching service found. Press Enter to explore all capabilities.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlowingSearchBar;
