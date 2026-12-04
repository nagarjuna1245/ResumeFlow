import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Globe, Star } from 'lucide-react';

export default function ResumeShowcase() {
  return (
    <div className="relative flex justify-center lg:justify-end">
      {/* Ambient decorative backdrop glow */}
      <div className="absolute -inset-8 bg-gradient-to-tr from-primary/15 via-transparent to-primary/5 rounded-[48px] blur-3xl -z-10" />

      {/* Main Resume Card - Realistic two-column template with tilt */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, rotate: 0 }}
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[480px] aspect-[480/620] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] overflow-hidden"
        style={{ transformOrigin: 'center center' }}
      >
        {/* Two Column Layout */}
        <div className="flex h-full">
          {/* LEFT SIDEBAR - Navy Background */}
          <div className="w-[35%] bg-[#1e2a3a] px-5 py-8 flex flex-col items-center text-center">
            {/* Profile Photo */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-dark border-[3px] border-white shadow-md mb-3 flex items-center justify-center overflow-hidden">
              <img 
                src="https://ui-avatars.com/api/?name=Maya+Chen&background=FF4D6D&color=fff&size=160&bold=true" 
                alt="Maya Chen"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name & Title */}
            <h3 className="text-white font-bold text-[13px] leading-tight mb-0.5">
              Maya Chen
            </h3>
            <p className="text-gray-300 text-[9px] leading-tight mb-4">
              Senior Product Designer
            </p>

            {/* Contact Info */}
            <div className="w-full space-y-2 mb-5 text-left">
              <div className="flex items-start gap-1.5">
                <Mail className="w-2.5 h-2.5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-[7px] leading-tight break-all">maya.chen@design.com</span>
              </div>
              <div className="flex items-start gap-1.5">
                <Phone className="w-2.5 h-2.5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-[7px] leading-tight">+1-415-555-0192</span>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="w-2.5 h-2.5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-[7px] leading-tight">San Francisco, CA</span>
              </div>
              <div className="flex items-start gap-1.5">
                <Linkedin className="w-2.5 h-2.5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-[7px] leading-tight break-all">linkedin.com/in/mayachen</span>
              </div>
              <div className="flex items-start gap-1.5">
                <Globe className="w-2.5 h-2.5 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 text-[7px] leading-tight">mayachen.design</span>
              </div>
            </div>

            {/* Languages Section */}
            <div className="w-full text-left mb-3">
              <div className="inline-block bg-white/10 px-2 py-0.5 rounded-full mb-2">
                <span className="text-white text-[7px] font-bold uppercase tracking-wide">Languages</span>
              </div>
              
              <div className="space-y-1.5">
                <div>
                  <div className="text-gray-300 text-[8px] mb-0.5">English</div>
                  <div className="flex gap-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  </div>
                </div>
                <div>
                  <div className="text-gray-300 text-[8px] mb-0.5">French</div>
                  <div className="flex gap-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT MAIN AREA - White Background */}
          <div className="w-[65%] bg-white px-4 py-6 overflow-y-auto text-left">
            {/* Work Experience Section */}
            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded-full mb-2">
                <div className="w-2 h-2 rounded-sm bg-primary"></div>
                <span className="text-[7px] font-bold uppercase tracking-wide text-gray-700">Work Experience</span>
              </div>

              {/* Job 1 */}
              <div className="mb-3">
                <h4 className="text-ink font-bold text-[10px] leading-tight">Airbnb</h4>
                <p className="text-ink/80 text-[8px] font-medium">Senior Product Designer</p>
                <p className="text-ink/50 text-[7px] mb-1.5">2022 - Present | Remote</p>
                <ul className="space-y-0.5 text-[7px] text-ink/70 leading-relaxed">
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Redesigned checkout UX flow, increasing conversion rate by 22% and reducing drop-off by 30%</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Led design system initiative adopted across 8 product teams</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Mentored 4 junior designers on UX research and prototyping</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Collaborated with engineering to ship 12+ features quarterly</span>
                  </li>
                </ul>
              </div>

              {/* Job 2 */}
              <div className="mb-3">
                <h4 className="text-ink font-bold text-[10px] leading-tight">Dropbox</h4>
                <p className="text-ink/80 text-[8px] font-medium">Product Designer</p>
                <p className="text-ink/50 text-[7px] mb-1.5">2019 - 2022 | San Francisco</p>
                <ul className="space-y-0.5 text-[7px] text-ink/70 leading-relaxed">
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Led cross-functional team to redesign file-sharing experience for 50M+ users</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Conducted 30+ user interviews and usability tests to inform product decisions</span>
                  </li>
                  <li className="flex gap-1">
                    <span className="text-primary shrink-0">•</span>
                    <span>Shipped mobile-first features improving engagement by 18%</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Education Section */}
            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded-full mb-2">
                <div className="w-2 h-2 rounded-sm bg-primary"></div>
                <span className="text-[7px] font-bold uppercase tracking-wide text-gray-700">Education</span>
              </div>

              <div className="space-y-2">
                <div>
                  <h4 className="text-ink font-bold text-[9px] leading-tight">Master of Fine Arts, Design</h4>
                  <p className="text-ink/60 text-[7px]">Rhode Island School of Design</p>
                  <p className="text-ink/50 text-[7px]">2017 - 2019</p>
                </div>
                <div>
                  <h4 className="text-ink font-bold text-[9px] leading-tight">Bachelor of Arts</h4>
                  <p className="text-ink/60 text-[7px]">UC Berkeley</p>
                  <p className="text-ink/50 text-[7px]">2013 - 2017</p>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-gray-100 px-2 py-1 rounded-full mb-2">
                <div className="w-2 h-2 rounded-sm bg-primary"></div>
                <span className="text-[7px] font-bold uppercase tracking-wide text-gray-700">Skills</span>
              </div>

              <ul className="space-y-0.5 text-[7px] text-ink/70 leading-relaxed">
                <li className="flex gap-1">
                  <span className="text-primary shrink-0">•</span>
                  <span>Figma & prototyping</span>
                </li>
                <li className="flex gap-1">
                  <span className="text-primary shrink-0">•</span>
                  <span>Design systems</span>
                </li>
                <li className="flex gap-1">
                  <span className="text-primary shrink-0">•</span>
                  <span>User research</span>
                </li>
                <li className="flex gap-1">
                  <span className="text-primary shrink-0">•</span>
                  <span>Cross-functional leadership</span>
                </li>
                <li className="flex gap-1">
                  <span className="text-primary shrink-0">•</span>
                  <span>Accessibility design</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* FLOATING TESTIMONIAL CARD 1 - Product Hunt Review */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        className="absolute -bottom-8 -left-4 sm:-left-8 lg:left-0 bg-white rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)] border border-gray-100 z-10 max-w-[220px]"
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden">
              <img 
                src="https://ui-avatars.com/api/?name=Andrew+Irwin&background=3B82F6&color=fff&size=80&bold=true" 
                alt="Andrew Irwin"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h5 className="text-ink font-bold text-sm leading-tight">Andrew Irwin</h5>
              <p className="text-ink-muted text-xs">Product Manager</p>
            </div>
          </div>
          {/* Product Hunt Badge */}
          <div className="w-6 h-6 rounded-full bg-[#FF6154] flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-[10px]">P</span>
          </div>
        </div>
        
        {/* Star Rating */}
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
          ))}
        </div>
      </motion.div>

      {/* FLOATING TESTIMONIAL CARD 2 - TikTok Quote */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
        className="absolute -bottom-24 sm:-bottom-20 left-8 sm:left-12 lg:left-16 bg-white rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.15)] border border-gray-100 z-10 max-w-[280px]"
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <p className="text-ink font-bold text-sm leading-snug flex-1">
            Powerful websites I wish I knew earlier: This one is a LIFESAVER 🎉
          </p>
          {/* TikTok Logo */}
          <svg className="w-5 h-5 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" fill="#000"/>
          </svg>
        </div>
        <p className="text-ink-muted text-xs">
          @username • 1.8 million views
        </p>
      </motion.div>
    </div>
  );
}
