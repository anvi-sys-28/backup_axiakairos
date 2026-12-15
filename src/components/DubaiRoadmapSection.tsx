import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import '@/styles/dubai-roadmap.css';

interface DubaiRoadmapSectionProps {
  id?: string;
  isLayered?: boolean;
  isDark?: boolean;
  hideViewMore?: boolean;
}

export interface ServiceStep {
  id: number;
  label: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
}

export const SERVICES: ServiceStep[] = [
  {
    id: 1,
    label: 'AI, Blockchain, and IoT Integration',
    category: 'Autonomous Systems & Edge Intelligence',
    title: 'AI, Blockchain, and IoT Integration',
    subtitle: 'Autonomous agentic workflows, smart contracts, and real-time edge telemetry connected directly to core ERP systems.',
    description: 'Connect physical operations to autonomous enterprise cores with unified edge sensor telemetry, cryptographically verified smart contracts, and real-time ERP execution.',
    image: '/1.webp',
    tags: ['Multi-Agent Workflows', 'Smart Contracts', 'Edge IoT Telemetry']
  },
  {
    id: 2,
    label: 'Application Managed IT Services',
    category: 'Proactive Enterprise Application Governance',
    title: 'Application Managed IT Services (AMS)',
    subtitle: 'Proactive SLA-backed support, continuous performance tuning, and 24/7 enterprise application monitoring across global hubs.',
    description: 'Mission-critical application support combining 24/7 follow-the-sun command centers, automated incident self-healing, and clean core SAP S/4HANA governance.',
    image: '/2.webp',
    tags: ['24/7 Global Command', 'Predictive AIOps', 'SLA Performance Guarantee']
  },
  {
    id: 3,
    label: 'Business Process Automation',
    category: 'Intelligent Enterprise Workflow Orchestration',
    title: 'Business Process Automation',
    subtitle: 'End-to-end intelligent RPA, document AI, and automated process cutovers delivering 80% cycle-time reduction.',
    description: 'Eliminate repetitive paperwork with cognitive vision document AI, side-by-side BTP workflow orchestration, and automated transaction pipelines.',
    image: '/3.webp',
    tags: ['Cognitive Document AI', 'BTP Orchestration', 'Dynamic Process Mining']
  },
  {
    id: 4,
    label: 'Cloud Platform Modernization',
    category: 'Multi-Cloud Mesh & Infrastructure Modernization',
    title: 'Cloud Platform Modernization',
    subtitle: 'Cloud-native architecture, sovereign hybrid migrations, and infrastructure automation across AWS, Azure, and Google Cloud.',
    description: 'Resilient multi-cloud foundations engineered with zero-downtime cutovers, containerized Kubernetes microservices, and FinOps cost optimization.',
    image: '/4.webp',
    tags: ['Hyperscaler Landing Zones', 'Zero-Downtime Migration', 'FinOps Governance']
  },
  {
    id: 5,
    label: 'Data Engineering and Analytics',
    category: 'Unified Data Fabric & Predictive Analytics',
    title: 'Data Engineering and Analytics',
    subtitle: 'Unified enterprise data fabric, real-time pipeline automation, and predictive business intelligence for executive decision-making.',
    description: 'Unified modern data fabrics connecting SAP Datasphere, Snowflake, and BigQuery with real-time Kafka streaming and executive BI dashboards.',
    image: '/5.webp',
    tags: ['Unified Data Fabric', 'Real-Time Streaming', 'Predictive Dashboards']
  }
];

export const DubaiRoadmapSection: React.FC<DubaiRoadmapSectionProps> = ({
  id = 'split',
  isLayered = false,
  isDark = false,
  hideViewMore = false,
}) => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState<number>(1);

  // ScrollSpy on window scroll: tracks which service is currently near middle of viewport
  useEffect(() => {
    let ticking = false;

    const checkActiveStep = () => {
      const targetY = window.innerHeight * 0.45;
      let closestId = 1;
      let minDistance = Infinity;

      for (const service of SERVICES) {
        const el = document.getElementById(`dubai-service-${service.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          const itemCenter = rect.top + rect.height / 2;
          const dist = Math.abs(itemCenter - targetY);
          if (dist < minDistance) {
            minDistance = dist;
            closestId = service.id;
          }
        }
      }

      setActiveStep(closestId);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(checkActiveStep);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    const timer = setTimeout(checkActiveStep, 150);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const handleStepClick = (serviceId: number) => {
    setActiveStep(serviceId);
    const target = document.getElementById(`dubai-service-${serviceId}`);
    if (target) {
      const navOffset = 130;
      const y = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleViewMore = () => {
    navigate('/services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeService = SERVICES.find(s => s.id === activeStep) || SERVICES[0];

  return (
    <section
      id={id}
      className={`dubai-roadmap-section ${isLayered ? 'is-layered' : 'is-hidden'}`}
      aria-label="Enterprise Consulting & Technology Solutions Roadmap"
    >
      <div className="max-w-6xl mx-auto w-full relative">
        {/* 2-Column Layout: Left Sticky Stepper & Title, Right Naturally Scrolled Stack */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative">
          
          {/* Left Column: Pinned Sticky throughout all 5 services! */}
          <div className="md:col-span-5 lg:col-span-4 sticky top-24 sm:top-28 z-20 flex flex-col justify-start pr-4 md:border-r border-slate-200/80 dark:border-white/10 select-none pb-6 self-start">
            
            {/* Header: Title and subtitle of current active service */}
            <div className="pb-3 border-b border-slate-200/80 dark:border-white/10 mb-4 transition-colors">
              <span className="text-[11px] font-bold tracking-wider text-[#073b3a] dark:text-[#2dd4bf] uppercase">
                {activeService.category}
              </span>
              <h2 className="dubai-header-title text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1 transition-all duration-300">
                {activeService.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-normal mt-1 leading-relaxed">
                {activeService.subtitle}
              </p>
            </div>

            {/* Stepper Buttons (1 to 5 + View more \/) */}
            <div className="dubai-stepper-container">
              {SERVICES.map((service) => {
                const isActive = activeStep === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleStepClick(service.id)}
                    className={`dubai-step-item ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="dubai-step-badge">{service.id}</span>
                    <span className="leading-tight text-left">{service.label}</span>
                  </button>
                );
              })}

              {/* 6th Option: View more \/ (omitted on /services page itself) */}
              {!hideViewMore && (
                <button
                  type="button"
                  onClick={handleViewMore}
                  className="dubai-step-item dubai-view-more-btn group hover:bg-[#073b3a]/[0.06] dark:hover:bg-[#073b3a]/30"
                  title="Navigate to Services Page"
                >
                  <span className="dubai-step-badge !bg-[#073b3a]/[0.08] dark:!bg-[#073b3a]/40 !text-[#073b3a] dark:!text-[#5eead4] border border-[#073b3a]/20 dark:border-[#2dd4bf]/30 group-hover:!bg-[#073b3a]/15 transition-colors">
                    <ChevronDown className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-tight font-semibold text-[#073b3a] dark:text-[#5eead4] flex items-center justify-between w-full">
                    <span>View more \/</span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Stacked Services scrolling with natural page scroll */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col space-y-20 sm:space-y-28 pl-2 md:pl-6 pb-20">
            {SERVICES.map((service) => {
              const isActive = activeStep === service.id;
              return (
                <div
                  key={service.id}
                  id={`dubai-service-${service.id}`}
                  className={`dubai-service-item min-h-[55vh] sm:min-h-[65vh] flex flex-col justify-center items-center text-center sm:text-left sm:items-start transition-all duration-500 ${
                    isActive ? 'is-active' : 'is-faded'
                  }`}
                >
                  {/* Visual 3D Image */}
                  <div className="w-full flex items-center justify-center py-2">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full max-w-[460px] sm:max-w-[500px] max-h-[300px] sm:max-h-[330px] object-contain drop-shadow-sm select-none transition-transform duration-500 hover:scale-[1.01]"
                      loading="lazy"
                    />
                  </div>

                  {/* Clean Concise Description */}
                  <div className="mt-2 space-y-2.5 max-w-2xl w-full">
                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                      {service.description}
                    </p>

                    {/* Clean Feature Tags */}
                    <div className="flex flex-wrap gap-2 pt-1 justify-center sm:justify-start">
                      {service.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="dubai-feature-pill">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#073b3a] dark:bg-[#2dd4bf] shrink-0" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DubaiRoadmapSection;
