import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Briefcase, GraduationCap, Award, Globe2, Languages } from 'lucide-react';

/**
 * Modern Two-Column Resume Template
 * Dark sidebar with profile, contact, languages
 * White main column with experience, education, skills
 * Matches the Brian T. Wayne design style
 */
export default function ModernTwoColumnTemplate({ data }) {
  const {
    name = 'Brian T. Wayne',
    title = 'Business Development Consultant',
    contact = {
      email: 'brian@wayne.com',
      phone: '+1-541-754-3010',
      location: 'California, USA',
      linkedin: 'linkedin.com/in/wayne-2345',
      website: 'wayne.com'
    },
    profileImage = null,
    summary = "I'm Brian Thomas Wayne, a business development consultant with a passion for helping companies achieve their growth potential. With my MBA degree and experience in strategy and relationship building, I strive to provide solutions that drive success for my clients.",
    experience = [],
    education = [],
    skills = [],
    languages = [
      { name: 'English', level: 5 },
      { name: 'Spanish', level: 3 }
    ]
  } = data;

  // Render language proficiency dots
  const renderLanguageDots = (level) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((dot) => (
          <div
            key={dot}
            className={`w-2 h-2 rounded-full ${
              dot <= level ? 'bg-white' : 'bg-white/25'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-white font-sans text-sm leading-relaxed">
      {/* Two Column Layout */}
      <div className="flex h-full">
        {/* LEFT SIDEBAR - Dark Navy */}
        <div className="w-[38%] bg-[#2C3E50] text-white p-8 flex flex-col">
          {/* Name & Title */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2 leading-tight text-white">
              {name}
            </h1>
            <p className="text-base text-white/90 font-light">
              {title}
            </p>
          </div>

          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-white/20 to-white/10 border-4 border-white/20 flex items-center justify-center overflow-hidden">
              {profileImage ? (
                <img src={profileImage} alt={name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
                  {name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="mb-8 space-y-3">
            {contact.email && (
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                <span className="text-sm text-white/90 break-all">{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                <span className="text-sm text-white/90">{contact.phone}</span>
              </div>
            )}
            {contact.location && (
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                <span className="text-sm text-white/90">{contact.location}</span>
              </div>
            )}
            {contact.linkedin && (
              <div className="flex items-start gap-3">
                <Linkedin className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                <span className="text-sm text-white/90 break-all">{contact.linkedin}</span>
              </div>
            )}
            {contact.website && (
              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 mt-0.5 flex-shrink-0 text-white/80" />
                <span className="text-sm text-white/90">{contact.website}</span>
              </div>
            )}
          </div>

          {/* Profile / About Me */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
              <Award className="w-5 h-5 text-white" />
              <h2 className="text-base font-semibold uppercase tracking-wider text-white">
                Profile
              </h2>
            </div>
            <p className="text-sm text-white/85 leading-relaxed">
              {summary}
            </p>
          </div>

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div className="mt-auto">
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/20">
                <Globe2 className="w-5 h-5 text-white" />
                <h2 className="text-base font-semibold uppercase tracking-wider text-white">
                  Languages
                </h2>
              </div>
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-white">{lang.name}</span>
                      {renderLanguageDots(lang.level)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT CONTENT AREA - White */}
        <div className="flex-1 bg-white p-8 overflow-y-auto">
          {/* Work Experience Section */}
          {experience && experience.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-5 pb-2 border-b-2 border-gray-200">
                <Briefcase className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-bold uppercase tracking-wider text-gray-800">
                  Work Experience
                </h2>
              </div>
              <div className="space-y-6">
                {experience.map((job, index) => (
                  <div key={index}>
                    {/* Company Name */}
                    <h3 className="text-base font-bold text-gray-900 mb-1">
                      {job.company}
                    </h3>
                    {/* Job Title */}
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      {job.role}
                    </p>
                    {/* Dates & Location */}
                    <p className="text-xs text-gray-500 mb-3">
                      {job.startDate} – {job.endDate} | {job.location || 'Remote'}
                    </p>
                    {/* Bullet Points */}
                    {job.bullets && job.bullets.length > 0 && (
                      <ul className="space-y-2 ml-4">
                        {job.bullets.map((bullet, idx) => (
                          <li key={idx} className="text-sm text-gray-700 leading-relaxed list-disc">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          {education && education.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-5 pb-2 border-b-2 border-gray-200">
                <GraduationCap className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-bold uppercase tracking-wider text-gray-800">
                  Education
                </h2>
              </div>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index}>
                    <h3 className="text-base font-bold text-gray-900 mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      {edu.school}
                    </p>
                    <p className="text-xs text-gray-500">
                      {edu.year} | {edu.location || 'USA'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Section */}
          {skills && skills.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-5 pb-2 border-b-2 border-gray-200">
                <Award className="w-5 h-5 text-gray-700" />
                <h2 className="text-base font-bold uppercase tracking-wider text-gray-800">
                  Skills
                </h2>
              </div>
              <ul className="space-y-2 ml-4">
                {skills.map((skill, index) => (
                  <li key={index} className="text-sm text-gray-700 list-disc">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
