import React from 'react';
import { Mail, Phone, Headphones, Building2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import ContactWithGlobe from '@/components/ui/contact-with-globe';
import { useCMS } from '@/lib/cmsStore';

export const ContactPage: React.FC = () => {
  const cms = useCMS();
  const cp = cms.contactPage;
  const { emails, phones, offices, noteOnStreetAddresses } = cp;

  const dynamicContactLinks = [
    {
      icon: Mail,
      label: emails.general,
      href: `mailto:${emails.general}`,
    },
    {
      icon: Phone,
      label: phones.general,
      href: `tel:${phones.general.replace(/[^0-9+]/g, '')}`,
    },
    {
      icon: Headphones,
      label: emails.sales || 'sales@axiakairos.com',
      href: `mailto:${emails.sales || 'sales@axiakairos.com'}`,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white dark:bg-[#05080e] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="w-full flex-1 flex flex-col pt-20 sm:pt-24">
        <ContactWithGlobe
          title={cp.title}
          subtitle={cp.eyebrow}
          description={cp.description}
          contactLinks={dynamicContactLinks}
        />

        {/* Global Corporate Operating Hubs Section */}
        {offices.length > 0 && (
          <section className="py-20 px-6 sm:px-10 lg:px-16 border-t border-slate-200 dark:border-slate-800 bg-[#f8f9fb] dark:bg-[#070b14] transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4945ff] dark:text-[#8c94ff] mb-2 font-mono">
                  {cp.hubsEyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b192c] dark:text-white">
                  {cp.hubsTitle}
                </h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                  {cp.hubsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {offices.map((office, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-[#4945ff]/40 dark:hover:border-[#4945ff]/40 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-3xl" role="img" aria-label={office.country}>
                          {office.flag}
                        </span>
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#eafbe7] text-[#288226] border border-[#bbf2b6]">
                          {office.status || 'Active Operations'}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#0b192c] dark:text-white mb-1">
                        {office.country}
                      </h3>
                      <p className="text-xs font-semibold text-[#4945ff] dark:text-[#8c94ff] mb-3">
                        {office.region}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {office.note}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <Building2 className="w-3.5 h-3.5 text-[#4945ff]" />
                      <span>Executive Hub</span>
                    </div>
                  </div>
                ))}
              </div>

              {noteOnStreetAddresses && (
                <div className="mt-12 p-5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center max-w-3xl mx-auto">
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {noteOnStreetAddresses}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
