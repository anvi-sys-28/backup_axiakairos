import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Layers, Search, Sparkles, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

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
  placeholder = 'Search for a service...',
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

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
    navigate(`/services#dubai-service-${serviceId}`);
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
      className={`relative w-full max-w-[540px] ${isOpen ? 'z-50' : 'z-20'} ${className}`}
    >
      {/* White Pill Search Bar with Left Search Icon, Divider & Circular Navy Arrow Button */}
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search capabilities and services"
        onClick={() => inputRef.current?.focus()}
        className="flex items-center w-full h-[54px] sm:h-[60px] rounded-full bg-white border border-slate-200/80 pl-5 pr-2 cursor-text shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-shadow focus-within:ring-2 focus-within:ring-[#0B132B]/20"
      >
        <Search className="w-[18px] h-[18px] text-[#334155] mr-3 shrink-0 stroke-[1.9]" aria-hidden="true" />
        <label htmlFor="nc-outline-search" className="sr-only">
          Search for a service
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
          className="w-full bg-transparent text-[14.5px] font-normal text-[#0B132B] placeholder:text-[#64748B] focus:outline-none tracking-[-0.01em]"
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
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 transition-colors shrink-0 mr-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Vertical Divider */}
        <span
          aria-hidden="true"
          className="h-[24px] w-px bg-slate-200 mx-2.5 shrink-0"
        />

        {/* Circular Dark Navy Arrow Submit Button */}
        <button
          type="submit"
          aria-label="Search"
          title="Search for a service"
          className="h-[40px] w-[40px] sm:h-[42px] sm:w-[42px] rounded-full bg-[#091529] hover:bg-[#132645] text-white flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none shrink-0"
        >
          <ArrowRight className="w-[17px] h-[17px] stroke-[2]" />
        </button>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-2xl bg-white border border-slate-200 shadow-[0_22px_50px_rgba(15,23,42,0.18)] overflow-hidden py-1.5 text-left">
          <div className="px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#0B132B]/70 border-b border-slate-100 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-3 h-3 text-[#0B132B]" />
              {query.trim() ? 'Matching Capabilities' : 'Core Enterprise Services'}
            </span>
            <span className="text-[10px] text-slate-400">Enter</span>
          </div>

          {suggestions.length > 0 ? (
            <ul role="listbox" className="max-h-[250px] overflow-y-auto divide-y divide-slate-100">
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
                  className={`px-4 py-2.5 flex items-center justify-between gap-2.5 cursor-pointer transition-colors ${
                    idx === selectedIndex
                      ? 'bg-slate-100 text-[#0B132B]'
                      : 'hover:bg-slate-50 text-[#0B132B]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#091529] shrink-0" />
                      <span className="text-[13px] font-semibold truncate">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-slate-500 truncate mt-0.5 pl-5.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-xs text-slate-500">
              No matching service found. Press Enter to explore all capabilities.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlowingSearchBar;
