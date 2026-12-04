import { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { templates } from '../data/templates';
import { resumeData as allSampleResumes } from '../data/resumeData';
import ResumePreview from '../components/resume/ResumePreview';
import ResumeDocument, { deriveFullResumeSections } from '../components/resume/ResumeDocument';
import ATSDashboard from '../ats/components/ATSDashboard';
import { useATSAnalysis } from '../ats/hooks/useATSAnalysis';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Grid,
  FileText,
  Wand2,
  Sparkles,
  ChevronDown,
  Download,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Camera,
  Plus,
  User,
  ChevronUp,
  ArrowLeft,
  Lightbulb,
  Check,
  MoveVertical,
  X,
  Link as LinkIcon,
  Globe,
  Flag,
  Calendar,
  Plane,
  CreditCard,
  Clock,
  ChevronRight,
  GripVertical,
  Eye,
  EyeOff,
  Trash2,
  IdCard,
  Bold,
  Italic,
  Underline,
  List,
  Link2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Bot,
  GraduationCap,
  Briefcase,
  Brain,
  Award,
  Compass,
  Folder,
  BarChart3,
  Medal,
  Building2,
  Book,
  Users,
  Feather,
  Puzzle,
  Upload,
  Menu,
  Share2,
} from 'lucide-react';

const SECTION_ICON_MAP = {
  experience: Briefcase,
  projects: Folder,
  education: GraduationCap,
  skills: Brain,
  certificates: Award,
  awards: Medal,
  languages: Globe,
};

// Dynamic Section Card Component
function DynamicSectionCard({ section, sectionFields, onUpdate, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(
    section.type === 'experience' || section.type === 'education'
  );
  const SectionIcon = SECTION_ICON_MAP[section.type] || IdCard;

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  const addEntry = () => {
    const newEntry = {
      id: Date.now(),
      isEditing: true,
      data: {},
    };
    onUpdate({ ...section, entries: [...section.entries, newEntry] });
  };

  const updateEntry = (entryId, updatedData) => {
    onUpdate({
      ...section,
      entries: section.entries.map(e => 
        e.id === entryId ? { ...e, data: updatedData } : e
      )
    });
  };

  const toggleEntryEdit = (entryId) => {
    onUpdate({
      ...section,
      entries: section.entries.map(e =>
        e.id === entryId ? { ...e, isEditing: !e.isEditing } : e
      )
    });
  };

  const deleteEntry = (entryId) => {
    onUpdate({
      ...section,
      entries: section.entries.filter(e => e.id !== entryId)
    });
  };

  const fields = sectionFields[section.type] || [];

  return (
    <div className="bg-surface rounded-2xl p-4 sm:p-5 border border-border shadow-bezel">
      {/* Header */}
      <button
        type="button"
        onClick={toggleExpanded}
        className="w-full flex items-center justify-between text-left cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-bg border border-border flex items-center justify-center shrink-0 text-ink">
            <SectionIcon className="w-4 h-4 text-primary" />
          </span>
          <span className="font-display font-semibold text-ink truncate">{section.label}</span>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-bg border border-border text-ink-muted shrink-0">
            {section.entries.length}
          </span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-ink-muted shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-ink-muted shrink-0" />
        )}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 space-y-2.5">
          <div className="border-t border-border/80"></div>

          {/* Entries */}
          {section.entries.map((entry, index) => {
            const primaryLabel =
              entry.data?.[fields[0]?.name] || entry.data?.title || entry.data?.name || 'New Entry';
            const secondaryLabel = fields[1]?.name ? entry.data?.[fields[1].name] : '';
            return (
            <div key={entry.id}>
              {!entry.isEditing ? (
                /* Collapsed Entry Row */
                <div className="flex items-center gap-3 p-2.5 hover:bg-bg/70 rounded-xl transition-colors">
                  <GripVertical className="w-4 h-4 text-ink-subtle cursor-grab shrink-0" />
                  <button
                    type="button"
                    onClick={() => toggleEntryEdit(entry.id)}
                    className="flex-1 text-left min-w-0 cursor-pointer"
                  >
                    <div className="font-semibold text-ink text-sm truncate">
                      {primaryLabel}
                    </div>
                    {secondaryLabel && (
                      <div className="text-xs text-ink-muted truncate">{secondaryLabel}</div>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteEntry(entry.id)}
                    className="w-8 h-8 flex items-center justify-center bg-bg rounded-lg hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                    aria-label="Delete entry"
                  >
                    <Trash2 className="w-4 h-4 text-ink-muted hover:text-primary" />
                  </button>
                </div>
              ) : (
                /* Edit Entry Form */
                <DynamicEntryForm
                  entry={entry}
                  fields={fields}
                  sectionLabel={section.label}
                  onUpdate={(data) => updateEntry(entry.id, data)}
                  onDone={() => toggleEntryEdit(entry.id)}
                  onDelete={() => deleteEntry(entry.id)}
                />
              )}

              {index < section.entries.length - 1 && (
                <div className="border-t border-border/60 my-1.5"></div>
              )}
            </div>
            );
          })}

          <div className="border-t border-border/80"></div>

          {/* Add Entry Button */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={addEntry}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-bg border border-border text-ink font-semibold text-xs sm:text-sm rounded-full hover:border-ink/40 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Entry</span>
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="ml-3 w-9 h-9 flex items-center justify-center bg-bg border border-border rounded-full hover:bg-rose-50 transition-colors cursor-pointer"
              aria-label="Remove section"
            >
              <Trash2 className="w-4 h-4 text-ink-muted hover:text-primary" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Dynamic Entry Form Component
function DynamicEntryForm({ entry, fields, sectionLabel, onUpdate, onDone, onDelete }) {
  const [formData, setFormData] = useState(entry.data || {});

  const handleFieldChange = (fieldName, value) => {
    const updated = { ...formData, [fieldName]: value };
    setFormData(updated);
    onUpdate(updated);
  };

  const renderField = (field) => {
    const value = formData[field.name] || '';

    switch (field.type) {
      case 'richtext':
        return (
          <div key={field.name} className="space-y-2">
            <label className="block text-xs font-bold text-[#1A1A2E]">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="bg-[#F1F1EF] rounded-lg">
              <RichTextEditor
                entryId={entry.id + field.name}
                initialContent={value}
                onContentChange={(id, e) => handleFieldChange(field.name, e.currentTarget.innerHTML)}
              />
            </div>
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name} className="space-y-2">
            <label className="block text-xs font-bold text-[#1A1A2E]">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63] resize-none"
              rows={3}
            />
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className="space-y-2">
            <label className="block text-xs font-bold text-[#1A1A2E]">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#EC1E63]"
            >
              <option value="">Select {field.label}</option>
              {field.options?.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        );

      case 'file':
        return (
          <div key={field.name} className="space-y-2">
            <label className="block text-xs font-bold text-[#1A1A2E]">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="file"
              accept={field.accept}
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => handleFieldChange(field.name, reader.result);
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] outline-none focus:ring-2 focus:ring-[#EC1E63]"
            />
          </div>
        );

      default: // text, email, tel, month, date
        return (
          <div key={field.name} className="space-y-2">
            <label className="block text-xs font-bold text-[#1A1A2E]">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type={field.type}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
            />
          </div>
        );
    }
  };

  return (
    <div className="border border-[#E5E5E5] rounded-xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#1A1A2E]">Edit Entry</h3>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 text-[#9CA3AF] hover:text-[#1A1A2E] text-xs transition-colors">
            <Lightbulb className="w-4 h-4" />
            <span>Get Tips</span>
          </button>
          <button
            onClick={onDelete}
            className="w-8 h-8 flex items-center justify-center bg-[#F1F1EF] rounded hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-4 h-4 text-[#9CA3AF] hover:text-red-500" />
          </button>
        </div>
      </div>

      {/* Dynamic Fields */}
      <div className="space-y-4">
        {fields.map(field => renderField(field))}
      </div>

      {/* Done Button */}
      <button
        onClick={onDone}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC1E63] to-[#FF6B4A] text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
      >
        <Check className="w-5 h-5" />
        <span>Done</span>
      </button>
    </div>
  );
}

// Section Preview Component (renders section data in live preview)
function SectionPreview({ sectionType, entryData, template }) {
  const bodyFont = template?.bodyFont || 'Georgia, serif';
  const headingFont = template?.headingFont || 'Georgia, serif';

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    if (dateStr.toLowerCase() === 'present') return 'Present';
    // Format YYYY-MM to MM/YYYY
    const [year, month] = dateStr.split('-');
    return month && year ? `${month}/${year}` : dateStr;
  };

  const formatDateRange = (start, end) => {
    const startFormatted = formatDate(start);
    const endFormatted = end ? formatDate(end) : 'Present';
    if (!startFormatted && !endFormatted) return '';
    if (!startFormatted) return endFormatted;
    if (!endFormatted) return startFormatted;
    return `${startFormatted} - ${endFormatted}`;
  };

  switch (sectionType) {
    case 'education':
      return (
        <div className="space-y-1">
          {entryData.school && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.school}
            </h3>
          )}
          {(entryData.degree || entryData.field) && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {[entryData.degree, entryData.field].filter(Boolean).join(' in ')}
            </p>
          )}
          {(entryData.startDate || entryData.endDate || entryData.location) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {[formatDateRange(entryData.startDate, entryData.endDate), entryData.location]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
          {entryData.description && (
            <div
              className="text-[#1A1A2E] mt-2"
              style={{ fontFamily: bodyFont }}
              dangerouslySetInnerHTML={{ __html: entryData.description }}
            />
          )}
        </div>
      );

    case 'experience':
      return (
        <div className="space-y-1">
          {entryData.position && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.position}
            </h3>
          )}
          {entryData.company && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.company}
            </p>
          )}
          {(entryData.startDate || entryData.endDate || entryData.location) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {[formatDateRange(entryData.startDate, entryData.endDate), entryData.location]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
          {entryData.description && (
            <div
              className="text-[#1A1A2E] mt-2"
              style={{ fontFamily: bodyFont }}
              dangerouslySetInnerHTML={{ __html: entryData.description }}
            />
          )}
        </div>
      );

    case 'skills':
      return (
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            {entryData.skillName && (
              <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
                {entryData.skillName}
              </h3>
            )}
            {entryData.proficiency && (
              <span className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
                {entryData.proficiency}
              </span>
            )}
          </div>
          {entryData.details && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.details}
            </p>
          )}
        </div>
      );

    case 'languages':
      return (
        <div className="flex items-center justify-between">
          {entryData.language && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.language}
            </h3>
          )}
          {entryData.proficiency && (
            <span className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {entryData.proficiency}
            </span>
          )}
        </div>
      );

    case 'certificates':
      return (
        <div className="space-y-1">
          {entryData.name && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.name}
            </h3>
          )}
          {entryData.issuer && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.issuer}
            </p>
          )}
          {(entryData.issueDate || entryData.expiryDate) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {formatDateRange(entryData.issueDate, entryData.expiryDate)}
            </p>
          )}
          {entryData.credentialId && (
            <p className="text-[#6B7280] text-xs" style={{ fontFamily: bodyFont }}>
              Credential ID: {entryData.credentialId}
            </p>
          )}
        </div>
      );

    case 'interests':
      return (
        <div className="space-y-1">
          {entryData.interest && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.interest}
            </h3>
          )}
          {entryData.details && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.details}
            </p>
          )}
        </div>
      );

    case 'projects':
      return (
        <div className="space-y-1">
          {entryData.title && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.title}
            </h3>
          )}
          {entryData.role && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.role}
            </p>
          )}
          {(entryData.startDate || entryData.endDate || entryData.url) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {[formatDateRange(entryData.startDate, entryData.endDate), entryData.url]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
          {entryData.description && (
            <div
              className="text-[#1A1A2E] mt-2"
              style={{ fontFamily: bodyFont }}
              dangerouslySetInnerHTML={{ __html: entryData.description }}
            />
          )}
        </div>
      );

    case 'courses':
      return (
        <div className="space-y-1">
          {entryData.title && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.title}
            </h3>
          )}
          {entryData.institution && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.institution}
            </p>
          )}
          {entryData.completionDate && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              Completed: {formatDate(entryData.completionDate)}
            </p>
          )}
          {entryData.certificateUrl && (
            <p className="text-[#6B7280] text-xs" style={{ fontFamily: bodyFont }}>
              Certificate: {entryData.certificateUrl}
            </p>
          )}
        </div>
      );

    case 'awards':
      return (
        <div className="space-y-1">
          {entryData.title && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.title}
            </h3>
          )}
          {entryData.issuer && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.issuer}
            </p>
          )}
          {entryData.date && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {formatDate(entryData.date)}
            </p>
          )}
          {entryData.description && (
            <p className="text-[#1A1A2E] mt-2" style={{ fontFamily: bodyFont }}>
              {entryData.description}
            </p>
          )}
        </div>
      );

    case 'organisations':
      return (
        <div className="space-y-1">
          {entryData.name && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.name}
            </h3>
          )}
          {entryData.role && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.role}
            </p>
          )}
          {(entryData.startDate || entryData.endDate) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {formatDateRange(entryData.startDate, entryData.endDate)}
            </p>
          )}
          {entryData.description && (
            <p className="text-[#1A1A2E] mt-2" style={{ fontFamily: bodyFont }}>
              {entryData.description}
            </p>
          )}
        </div>
      );

    case 'publications':
      return (
        <div className="space-y-1">
          {entryData.title && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.title}
            </h3>
          )}
          {entryData.publisher && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {entryData.publisher}
            </p>
          )}
          {(entryData.date || entryData.url) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {[formatDate(entryData.date), entryData.url].filter(Boolean).join(' • ')}
            </p>
          )}
          {entryData.description && (
            <p className="text-[#1A1A2E] mt-2" style={{ fontFamily: bodyFont }}>
              {entryData.description}
            </p>
          )}
        </div>
      );

    case 'references':
      return (
        <div className="space-y-1">
          {entryData.name && (
            <h3 className="font-bold text-[#1A1A2E]" style={{ fontFamily: headingFont }}>
              {entryData.name}
            </h3>
          )}
          {(entryData.position || entryData.company) && (
            <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
              {[entryData.position, entryData.company].filter(Boolean).join(' at ')}
            </p>
          )}
          {(entryData.email || entryData.phone) && (
            <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
              {[entryData.email, entryData.phone].filter(Boolean).join(' • ')}
            </p>
          )}
        </div>
      );

    case 'declaration':
      return (
        <div className="space-y-2">
          {entryData.text && (
            <div
              className="text-[#1A1A2E]"
              style={{ fontFamily: bodyFont }}
              dangerouslySetInnerHTML={{ __html: entryData.text }}
            />
          )}
          <div className="flex items-center gap-4 mt-3">
            {entryData.place && (
              <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
                Place: {entryData.place}
              </p>
            )}
            {entryData.date && (
              <p className="text-[#6B7280] text-sm" style={{ fontFamily: bodyFont }}>
                Date: {formatDate(entryData.date)}
              </p>
            )}
          </div>
          {entryData.signature && (
            <img src={entryData.signature} alt="Signature" className="h-12 mt-2" />
          )}
        </div>
      );

    case 'custom':
      // Render all fields generically for custom sections
      return (
        <div className="space-y-2">
          {Object.entries(entryData).map(([key, value]) => {
            if (!value || key === 'id') return null;
            return (
              <div key={key}>
                <p className="font-bold text-[#1A1A2E] text-sm" style={{ fontFamily: headingFont }}>
                  {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:
                </p>
                <p className="text-[#1A1A2E]" style={{ fontFamily: bodyFont }}>
                  {value}
                </p>
              </div>
            );
          })}
        </div>
      );

    default:
      return null;
  }
}

// Rich Text Editor Component (prevents cursor jump)
function RichTextEditor({ entryId, initialContent, onContentChange }) {
  const editorRef = useRef(null);
  const contentLoadedRef = useRef(false);

  useEffect(() => {
    // Set content when editor opens or entry changes
    if (editorRef.current && !contentLoadedRef.current) {
      editorRef.current.innerHTML = initialContent || '';
      contentLoadedRef.current = true;
    }
    
    // Reset flag when entry changes
    return () => {
      contentLoadedRef.current = false;
    };
  }, [entryId]);

  const handleInput = (e) => {
    onContentChange(entryId, e);
  };

  return (
    <div
      ref={editorRef}
      contentEditable
      suppressContentEditableWarning
      onInput={handleInput}
      className="w-full bg-[#F1F1EF] rounded-b-lg p-4 text-sm text-[#1A1A2E] min-h-[150px] outline-none focus:ring-2 focus:ring-[#EC1E63] overflow-auto"
      style={{
        wordBreak: 'break-word',
        overflowWrap: 'anywhere',
      }}
      data-placeholder="Write a professional summary or objective statement that highlights your key qualifications and career goals…"
    />
  );
}

export default function ResumeBuilderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const templateIdParam = searchParams.get('templateId');

  const { template, initialResume } = useMemo(() => {
    const stateTemplate = location.state?.template;
    const stateResume = location.state?.resumeData;
    const resolvedTemplate =
      stateTemplate ||
      (templateIdParam ? templates.find((t) => t.id === templateIdParam) : null) ||
      templates[0];

    let resolvedResume = stateResume;
    if (!resolvedResume && resolvedTemplate) {
      const idx = Math.max(0, templates.findIndex((t) => t.id === resolvedTemplate.id));
      const matching = allSampleResumes.filter((r) => {
        if (resolvedTemplate.category === 'Technical') {
          return r.category === 'Software Engineering' || r.category === 'Data Analysis';
        }
        if (resolvedTemplate.category === 'Executive') {
          return r.seniority === 'Executive' || r.seniority === 'Senior';
        }
        if (resolvedTemplate.category === 'Creative') {
          return (
            r.category === 'Product Design' ||
            r.category === 'Marketing' ||
            r.category === 'Content'
          );
        }
        return true;
      });
      const pool = matching.length > 0 ? matching : allSampleResumes;
      resolvedResume = pool[idx % pool.length];
    }

    return { template: resolvedTemplate, initialResume: resolvedResume || allSampleResumes[0] };
  }, [location.state, templateIdParam]);

  const fileInputRef = useRef(null);
  const modalFileInputRef = useRef(null);
  const previewDomRef = useRef(null);

  const [activeBuilderTab, setActiveBuilderTab] = useState('content');
  const [jobDescription, setJobDescription] = useState('');

  // State management - hydrated in real time from selected template's reference resume
  const [personalInfo, setPersonalInfo] = useState(() => ({
    name: initialResume?.name || '',
    professionalTitle: initialResume?.title || '',
    email: initialResume?.contact?.email || initialResume?.email || '',
    phone: initialResume?.contact?.phone || initialResume?.phone || '',
    address: initialResume?.contact?.location || initialResume?.location || '',
    photo: null,
    linkedin: initialResume?.contact?.linkedin || '',
    website: initialResume?.website || '',
    nationality: '',
    dateOfBirth: '',
    visa: '',
    passportId: '',
    availability: '',
  }));

  const [summary, setSummary] = useState('');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showMoreFields, setShowMoreFields] = useState(false);
  const [addedFields, setAddedFields] = useState(() =>
    initialResume?.contact?.linkedin ? ['linkedin'] : []
  );

  // Summary section state
  const [summaryEntries, setSummaryEntries] = useState(() => [
    {
      id: 1,
      label: 'Professional Summary',
      content: initialResume?.summary || '',
      isHidden: false,
      isEditing: false,
      alignment: 'left',
    },
  ]);
  const [summaryHeading, setSummaryHeading] = useState('Summary');
  const [isEditingHeading, setIsEditingHeading] = useState(false);
  const [tempHeading, setTempHeading] = useState('Summary');
  const [currentAlignment, setCurrentAlignment] = useState('left');

  // Add Content Modal state
  const [isAddContentOpen, setIsAddContentOpen] = useState(false);
  const [isCustomSectionMode, setIsCustomSectionMode] = useState(false);
  const [customSectionName, setCustomSectionName] = useState('');

  // Mobile preview state
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const buildInitialSections = (res) => {
    const built = [];
    if (res?.experience?.length) {
      built.push({
        id: 'section-exp',
        type: 'experience',
        label: 'Professional Experience',
        entries: res.experience.map((exp, i) => ({
          id: 1000 + i,
          isEditing: false,
          data: {
            company: exp.company || '',
            position: exp.role || '',
            startDate: exp.startDate || '',
            endDate: exp.endDate || '',
            location: exp.location || res?.contact?.location || '',
            description: exp.bullets?.length
              ? `<ul class="list-disc pl-5 space-y-1">${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
              : '',
          },
        })),
      });
    }
    const derived = deriveFullResumeSections(res);

    if (derived.projects?.length) {
      built.push({
        id: 'section-projects',
        type: 'projects',
        label: 'Projects & Initiatives',
        entries: derived.projects.map((proj, i) => ({
          id: 6000 + i,
          isEditing: false,
          data: {
            title: proj.name || '',
            role: res?.title || '',
            description: proj.detail || '',
          },
        })),
      });
    }
    if (res?.education?.length) {
      built.push({
        id: 'section-edu',
        type: 'education',
        label: 'Education',
        entries: res.education.map((edu, i) => ({
          id: 2000 + i,
          isEditing: false,
          data: {
            school: edu.school || '',
            degree: edu.degree || '',
            endDate: edu.year || '',
            location: res?.contact?.location || '',
            description: edu.honors || '',
          },
        })),
      });
    }
    if (res?.skills?.length) {
      built.push({
        id: 'section-skills',
        type: 'skills',
        label: 'Skills',
        entries: res.skills.map((skill, i) => ({
          id: 3000 + i,
          isEditing: false,
          data: {
            skillName: skill,
            proficiency: 'Advanced',
          },
        })),
      });
    }
    if (derived.certifications?.length) {
      built.push({
        id: 'section-certs',
        type: 'certificates',
        label: 'Certifications',
        entries: derived.certifications.map((cert, i) => ({
          id: 4000 + i,
          isEditing: false,
          data: {
            name: cert,
            issuer: res?.category || 'Accredited Board',
            issueDate: '2024',
          },
        })),
      });
    }
    if (derived.achievements?.length) {
      built.push({
        id: 'section-awards',
        type: 'awards',
        label: 'Key Achievements',
        entries: derived.achievements.map((ach, i) => ({
          id: 7000 + i,
          isEditing: false,
          data: {
            title: ach,
            issuer: res?.experience?.[0]?.company || res?.category || '',
            date: '2025',
          },
        })),
      });
    }
    if (derived.languages?.length) {
      built.push({
        id: 'section-langs',
        type: 'languages',
        label: 'Languages',
        entries: derived.languages.map((lang, i) => ({
          id: 5000 + i,
          isEditing: false,
          data: {
            language: lang.name,
            proficiency: lang.level,
          },
        })),
      });
    }
    return built;
  };

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [addedSections, setAddedSections] = useState(() => [
    'summary',
    'experience',
    'projects',
    'education',
    'skills',
    'certificates',
    'awards',
    'languages',
  ]);
  const [sections, setSections] = useState(() => buildInitialSections(initialResume));

  // Re-hydrate if user navigates to a different templateId while mounted
  useEffect(() => {
    if (!initialResume) return;
    setPersonalInfo((prev) => ({
      ...prev,
      name: initialResume.name || '',
      professionalTitle: initialResume.title || '',
      email: initialResume.contact?.email || initialResume.email || '',
      phone: initialResume.contact?.phone || initialResume.phone || '',
      address: initialResume.contact?.location || initialResume.location || '',
      linkedin: initialResume.contact?.linkedin || '',
      website: initialResume.website || '',
    }));
    setSummaryEntries([
      {
        id: 1,
        label: 'Professional Summary',
        content: initialResume.summary || '',
        isHidden: false,
        isEditing: false,
        alignment: 'left',
      },
    ]);
    setAddedSections([
      'summary',
      'experience',
      'projects',
      'education',
      'skills',
      'certificates',
      'awards',
      'languages',
    ]);
    setSections(buildInitialSections(initialResume));
  }, [initialResume]);

  const handleDownloadPdf = () => {
    const prevTitle = document.title;
    const cleanName = (personalInfo.name || initialResume?.name || 'Resume').replace(/\s+/g, '_');
    document.title = `${cleanName}_Resume`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 300);
  };

  // Real-Time Local ATS Analyzer
  const {
    analysis: atsAnalysis,
    customKeywords: atsCustomKeywords,
    removedKeywords: atsRemovedKeywords,
    addCustomKeyword: addAtsCustomKeyword,
    removeKeyword: removeAtsKeyword,
    resetKeywordOverrides: resetAtsKeywordOverrides,
  } = useATSAnalysis({
    personalInfo,
    summaryEntries,
    sections,
    template,
    jobDescription,
    previewRef: previewDomRef,
  });

  const handleNavigateToSection = (targetSectionId) => {
    setActiveBuilderTab('content');
    if (targetSectionId === 'add-content') {
      setTimeout(() => setIsAddContentOpen(true), 80);
      return;
    }
    if (targetSectionId === 'summary-section') {
      setIsSummaryExpanded(true);
    }
    setTimeout(() => {
      const el = document.getElementById(targetSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  // Real-time resume object synced with every editor change for live preview
  const liveResumeData = useMemo(() => {
    const activeSummary = summaryEntries
      .filter((entry) => entry.content && !entry.isHidden)
      .map((entry) => entry.content)
      .join('\n\n');

    const expSection = sections.find((s) => s.type === 'experience');
    const projSection = sections.find((s) => s.type === 'projects');
    const eduSection = sections.find((s) => s.type === 'education');
    const skillsSection = sections.find((s) => s.type === 'skills');
    const certsSection = sections.find((s) => s.type === 'certificates');
    const awardsSection = sections.find((s) => s.type === 'awards');
    const langsSection = sections.find((s) => s.type === 'languages');

    return {
      ...initialResume,
      name: personalInfo.name || initialResume?.name || 'Your Name',
      title: personalInfo.professionalTitle || initialResume?.title || '',
      photo: personalInfo.photo,
      contact: {
        email: personalInfo.email,
        phone: personalInfo.phone,
        location: personalInfo.address,
        linkedin: personalInfo.linkedin || personalInfo.website,
      },
      summary: activeSummary,
      experience: expSection
        ? expSection.entries
            .filter((e) => e.data && (e.data.company || e.data.position))
            .map((e) => ({
              company: e.data.company || '',
              role: e.data.position || '',
              startDate: e.data.startDate || '',
              endDate: e.data.endDate || '',
              location: e.data.location || personalInfo.address || '',
              descriptionHtml: e.data.description || '',
              bullets: [],
            }))
        : initialResume?.experience || [],
      projects: projSection
        ? projSection.entries
            .filter((e) => e.data?.title)
            .map((e) => ({
              name: e.data.title,
              detail: (e.data.description || '').replace(/<[^>]+>/g, ' ').trim(),
            }))
        : undefined,
      education: eduSection
        ? eduSection.entries
            .filter((e) => e.data && (e.data.school || e.data.degree))
            .map((e) => ({
              school: e.data.school || '',
              degree: [e.data.degree, e.data.field].filter(Boolean).join(' in '),
              year: e.data.endDate || e.data.startDate || '',
              honors: e.data.description || '',
            }))
        : initialResume?.education || [],
      skills: skillsSection
        ? skillsSection.entries
            .map((e) => e.data?.skillName)
            .filter(Boolean)
        : initialResume?.skills || [],
      certifications: certsSection
        ? certsSection.entries
            .map((e) => e.data?.name)
            .filter(Boolean)
        : undefined,
      achievements: awardsSection
        ? awardsSection.entries
            .map((e) => e.data?.title)
            .filter(Boolean)
        : undefined,
      languages: langsSection
        ? langsSection.entries
            .filter((e) => e.data?.language)
            .map((e) => ({
              name: e.data.language,
              level: e.data.proficiency || 'Fluent',
            }))
        : undefined,
    };
  }, [personalInfo, summaryEntries, sections, initialResume]);

  // Handle photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPersonalInfo((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Available optional fields
  const optionalFields = [
    { id: 'linkedin', label: 'LinkedIn', icon: LinkIcon, placeholder: 'LinkedIn profile URL' },
    { id: 'website', label: 'Website', icon: Globe, placeholder: 'Your website URL' },
    { id: 'nationality', label: 'Nationality', icon: Flag, placeholder: 'Your nationality' },
    { id: 'dateOfBirth', label: 'Date of Birth', icon: Calendar, placeholder: 'DD/MM/YYYY' },
    { id: 'visa', label: 'Visa', icon: Plane, placeholder: 'Visa status' },
    { id: 'passportId', label: 'Passport or Id', icon: CreditCard, placeholder: 'Passport/ID number' },
    { id: 'availability', label: 'Availability', icon: Clock, placeholder: 'When can you start?' },
  ];

  // All 14 available sections for Add Content modal
  const availableSections = [
    { id: 'education', label: 'Education', icon: GraduationCap, description: 'Add your degrees and schools. Include your focus, honors, or exchange terms.' },
    { id: 'experience', label: 'Professional Experience', icon: Briefcase, description: 'Add your professional roles and employer history including internships.' },
    { id: 'skills', label: 'Skills', icon: Brain, description: 'Add your hard and soft skills that help you stand out from the crowd today.' },
    { id: 'languages', label: 'Languages', icon: Globe, description: 'Add your languages and proficiency level to show your communication range.' },
    { id: 'certificates', label: 'Certificates', icon: Award, description: 'Add your industry certificates or licences. Include issuer and date earned.' },
    { id: 'interests', label: 'Interests', icon: Compass, description: 'Add relevant personal interests that support your career story and cultural fit.' },
    { id: 'projects', label: 'Projects', icon: Folder, description: 'Add key projects you participated in and highlight your challenges, role, and impact.' },
    { id: 'courses', label: 'Courses', icon: BarChart3, description: 'Add online or in-person courses and trainings you joined and completed.' },
    { id: 'awards', label: 'Awards', icon: Medal, description: 'Add your awards and recognitions from industry, competitions, or academia.' },
    { id: 'organisations', label: 'Organisations', icon: Building2, description: 'Add your memberships or volunteering with organisations including your role.' },
    { id: 'publications', label: 'Publications', icon: Book, description: 'Add publications, articles, or books you wrote or contributed to.' },
    { id: 'references', label: 'References', icon: Users, description: 'Add your references from managers or coworkers, including their contact details.' },
    { id: 'declaration', label: 'Declaration', icon: Feather, description: 'Add your declaration by creating or uploading your personal signature.' },
    { id: 'custom', label: 'Custom', icon: Puzzle, description: 'Add a custom section for anything else, or combine sections cleanly.', isCustom: true },
  ];

  // Section-specific field configurations
  const sectionFields = {
    education: [
      { name: 'school', label: 'School', type: 'text', placeholder: 'e.g., Harvard University', required: true },
      { name: 'degree', label: 'Degree', type: 'text', placeholder: 'e.g., Bachelor of Science', required: true },
      { name: 'field', label: 'Field of Study', type: 'text', placeholder: 'e.g., Computer Science' },
      { name: 'startDate', label: 'Start Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'endDate', label: 'End Date', type: 'month', placeholder: 'MM/YYYY or Present' },
      { name: 'location', label: 'Location', type: 'text', placeholder: 'e.g., Cambridge, MA' },
      { name: 'description', label: 'Description', type: 'richtext', placeholder: 'Describe your achievements, honors, relevant coursework...' },
    ],
    experience: [
      { name: 'company', label: 'Company', type: 'text', placeholder: 'e.g., Google', required: true },
      { name: 'position', label: 'Position', type: 'text', placeholder: 'e.g., Senior Software Engineer', required: true },
      { name: 'startDate', label: 'Start Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'endDate', label: 'End Date', type: 'month', placeholder: 'MM/YYYY or Present' },
      { name: 'location', label: 'Location', type: 'text', placeholder: 'e.g., San Francisco, CA' },
      { name: 'description', label: 'Description', type: 'richtext', placeholder: 'Describe your responsibilities, achievements, and impact...' },
    ],
    skills: [
      { name: 'skillName', label: 'Skill Name', type: 'text', placeholder: 'e.g., JavaScript, Project Management', required: true },
      { name: 'proficiency', label: 'Proficiency Level', type: 'select', options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
      { name: 'description', label: 'Details (optional)', type: 'textarea', placeholder: 'Add context or specific technologies...' },
    ],
    languages: [
      { name: 'language', label: 'Language', type: 'text', placeholder: 'e.g., Spanish', required: true },
      { name: 'proficiency', label: 'Proficiency', type: 'select', options: ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'] },
    ],
    certificates: [
      { name: 'name', label: 'Certificate Name', type: 'text', placeholder: 'e.g., AWS Certified Solutions Architect', required: true },
      { name: 'issuer', label: 'Issuing Organization', type: 'text', placeholder: 'e.g., Amazon Web Services' },
      { name: 'issueDate', label: 'Issue Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'expiryDate', label: 'Expiry Date', type: 'month', placeholder: 'MM/YYYY or No Expiration' },
      { name: 'credentialId', label: 'Credential ID', type: 'text', placeholder: 'Certificate ID or URL' },
    ],
    interests: [
      { name: 'interest', label: 'Interest', type: 'text', placeholder: 'e.g., Photography, Hiking, Open Source', required: true },
      { name: 'description', label: 'Details (optional)', type: 'textarea', placeholder: 'Add relevant context...' },
    ],
    projects: [
      { name: 'title', label: 'Project Title', type: 'text', placeholder: 'e.g., E-commerce Platform', required: true },
      { name: 'role', label: 'Your Role', type: 'text', placeholder: 'e.g., Lead Developer' },
      { name: 'startDate', label: 'Start Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'endDate', label: 'End Date', type: 'month', placeholder: 'MM/YYYY or Ongoing' },
      { name: 'url', label: 'Project URL', type: 'text', placeholder: 'https://...' },
      { name: 'description', label: 'Description', type: 'richtext', placeholder: 'Describe the project, your challenges, and impact...' },
    ],
    courses: [
      { name: 'title', label: 'Course Title', type: 'text', placeholder: 'e.g., Machine Learning Specialization', required: true },
      { name: 'institution', label: 'Institution/Platform', type: 'text', placeholder: 'e.g., Coursera, Udemy' },
      { name: 'completionDate', label: 'Completion Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'certificate', label: 'Certificate URL', type: 'text', placeholder: 'https://...' },
    ],
    awards: [
      { name: 'title', label: 'Award Title', type: 'text', placeholder: 'e.g., Employee of the Year', required: true },
      { name: 'issuer', label: 'Awarded By', type: 'text', placeholder: 'e.g., Company Name, Organization' },
      { name: 'date', label: 'Date Received', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Why you received this award...' },
    ],
    organisations: [
      { name: 'name', label: 'Organization Name', type: 'text', placeholder: 'e.g., Red Cross, IEEE', required: true },
      { name: 'role', label: 'Your Role', type: 'text', placeholder: 'e.g., Volunteer, Member' },
      { name: 'startDate', label: 'Start Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'endDate', label: 'End Date', type: 'month', placeholder: 'MM/YYYY or Present' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe your involvement and contributions...' },
    ],
    publications: [
      { name: 'title', label: 'Publication Title', type: 'text', placeholder: 'e.g., Research Paper Title', required: true },
      { name: 'publisher', label: 'Publisher', type: 'text', placeholder: 'e.g., IEEE, Medium' },
      { name: 'date', label: 'Publication Date', type: 'month', placeholder: 'MM/YYYY' },
      { name: 'url', label: 'URL', type: 'text', placeholder: 'https://...' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Brief summary of the publication...' },
    ],
    references: [
      { name: 'name', label: 'Reference Name', type: 'text', placeholder: 'e.g., John Smith', required: true },
      { name: 'position', label: 'Position', type: 'text', placeholder: 'e.g., Senior Manager' },
      { name: 'company', label: 'Company', type: 'text', placeholder: 'e.g., Google' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'john.smith@example.com' },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 123-4567' },
    ],
    declaration: [
      { name: 'text', label: 'Declaration Text', type: 'richtext', placeholder: 'I hereby declare that the information provided is true...' },
      { name: 'place', label: 'Place', type: 'text', placeholder: 'e.g., New York' },
      { name: 'date', label: 'Date', type: 'date', placeholder: 'DD/MM/YYYY' },
      { name: 'signature', label: 'Signature', type: 'file', accept: 'image/*', placeholder: 'Upload signature image' },
    ],
  };

  // Handle adding optional field
  const handleAddField = (fieldId) => {
    if (!addedFields.includes(fieldId)) {
      setAddedFields([...addedFields, fieldId]);
    }
  };

  // Open modal
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Summary section handlers
  const toggleSummaryExpanded = () => {
    setIsSummaryExpanded(!isSummaryExpanded);
  };

  const addSummaryEntry = () => {
    const newEntry = {
      id: Date.now(),
      label: 'New Entry',
      content: '',
      isHidden: false,
      isEditing: false,
      alignment: 'left',
    };
    setSummaryEntries([...summaryEntries, newEntry]);
  };

  const toggleEntryEdit = (entryId) => {
    setSummaryEntries(
      summaryEntries.map((entry) =>
        entry.id === entryId ? { ...entry, isEditing: !entry.isEditing } : entry
      )
    );
    // Set current alignment when opening editor
    const entry = summaryEntries.find(e => e.id === entryId);
    if (entry) {
      setCurrentAlignment(entry.alignment || 'left');
    }
  };

  const updateEntryContent = (entryId, content) => {
    setSummaryEntries(
      summaryEntries.map((entry) =>
        entry.id === entryId ? { ...entry, content } : entry
      )
    );
  };

  // Handle contentEditable input without cursor jump
  const handleContentEdit = (entryId, e) => {
    updateEntryContent(entryId, e.currentTarget.innerHTML);
  };

  const updateEntryAlignment = (entryId, alignment) => {
    setSummaryEntries(
      summaryEntries.map((entry) =>
        entry.id === entryId ? { ...entry, alignment } : entry
      )
    );
    setCurrentAlignment(alignment);
  };

  // Rich text formatting functions
  const applyFormatting = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const insertLink = () => {
    const url = prompt('Enter URL:');
    if (url) {
      document.execCommand('createLink', false, url);
    }
  };

  const applyAlignment = (entryId, alignment) => {
    const alignmentMap = {
      left: 'justifyLeft',
      center: 'justifyCenter',
      right: 'justifyRight',
      justify: 'justifyFull',
    };
    document.execCommand(alignmentMap[alignment], false, null);
    updateEntryAlignment(entryId, alignment);
  };

  const toggleEntryVisibility = (entryId) => {
    setSummaryEntries(
      summaryEntries.map((entry) =>
        entry.id === entryId ? { ...entry, isHidden: !entry.isHidden } : entry
      )
    );
  };

  const deleteEntry = (entryId) => {
    setSummaryEntries(summaryEntries.filter((entry) => entry.id !== entryId));
  };

  const saveHeading = () => {
    setSummaryHeading(tempHeading);
    setIsEditingHeading(false);
  };

  const cancelHeadingEdit = () => {
    setTempHeading(summaryHeading);
    setIsEditingHeading(false);
  };

  // Add Content modal handlers
  const openAddContentModal = () => {
    setIsAddContentOpen(true);
    setIsCustomSectionMode(false);
    setCustomSectionName('');
  };

  const closeAddContentModal = () => {
    setIsAddContentOpen(false);
    setTimeout(() => {
      setIsCustomSectionMode(false);
      setCustomSectionName('');
    }, 200); // After animation
  };

  const handleSectionClick = (sectionId, sectionLabel) => {
    if (sectionId === 'custom') {
      setIsCustomSectionMode(true);
      return;
    }

    // Add section with structure for entries
    const newSection = {
      id: Date.now(),
      type: sectionId,
      label: sectionLabel,
      isExpanded: false,
      entries: [{
        id: Date.now(),
        isEditing: true, // Open editor immediately
        data: {} // Section-specific data
      }],
    };

    setSections([...sections, newSection]);
    setAddedSections([...addedSections, sectionId]);
    closeAddContentModal();
  };

  const handleAddCustomSection = () => {
    if (!customSectionName.trim()) return;

    const newSection = {
      id: Date.now(),
      type: 'custom',
      label: customSectionName,
      isExpanded: false,
      entries: [],
    };

    setSections([...sections, newSection]);
    setAddedSections([...addedSections, 'custom-' + Date.now()]);
    closeAddContentModal();
  };

  // Check if header should be filled (at least one field + photo)
  const hasHeaderContent = personalInfo.name || personalInfo.email || personalInfo.phone || personalInfo.address || personalInfo.photo;

  return (
    <div className="min-h-[100dvh] bg-bg">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-[68px] bg-surface/95 backdrop-blur-md border-b border-border px-3 sm:px-6 flex items-center justify-between z-50 no-print">
        {/* Left Nav Group */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#5B5F6B] hover:text-[#1A1A2E] transition-colors"
            title="Back to templates"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <button className="hidden md:flex items-center gap-2 text-[#9CA3AF] hover:text-[#1A1A2E] transition-colors">
            <Grid className="w-5 h-5" />
            <span className="font-medium hidden lg:inline">Overview</span>
          </button>
          
          <button
            type="button"
            onClick={() => setActiveBuilderTab('content')}
            className={`flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-full font-semibold transition-colors cursor-pointer ${
              activeBuilderTab === 'content'
                ? 'bg-[#FDECF3] text-[#E11D48]'
                : 'text-[#5B5F6B] hover:text-[#1A1A2E]'
            }`}
          >
            <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Content</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveBuilderTab('ats')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full font-semibold transition-colors cursor-pointer ${
              activeBuilderTab === 'ats'
                ? 'bg-[#12131A] text-white'
                : 'bg-[#F6F4EF] text-[#12131A] hover:bg-[#EFECE4] border border-[#E5E1D8]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-xs sm:text-sm">ATS Analyzer</span>
            <span
              className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold tabular-nums text-white"
              style={{ backgroundColor: atsAnalysis.band.color }}
            >
              {atsAnalysis.overallScore}
            </span>
          </button>
        </div>

        {/* Right Nav Group */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop buttons - hidden on mobile */}
          <button className="hidden sm:flex items-center gap-2 bg-[#F1F1EF] text-[#1A1A2E] px-3 sm:px-4 py-2 rounded-full font-medium hover:bg-[#E5E5E3] transition-colors text-sm">
            <span className="max-w-[100px] truncate">{template?.name || 'Resume 1'}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="hidden sm:flex items-center gap-1.5 sm:gap-2 bg-[#1A1A2E] text-white px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl font-bold hover:bg-[#2A2A3E] transition-colors shadow-sm text-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download</span>
          </button>
          
          <button className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 items-center justify-center border border-[#D1D1D1] rounded-lg hover:bg-[#F9F9F9] transition-colors">
            <MoreVertical className="w-5 h-5 text-[#5B5F6B]" />
          </button>

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="sm:hidden w-10 h-10 flex items-center justify-center border border-[#D1D1D1] rounded-lg hover:bg-[#F9F9F9] transition-colors"
          >
            <Menu className="w-5 h-5 text-[#1A1A2E]" />
          </button>
        </div>
      </nav>

      {/* Mobile Hamburger Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/30 z-[55] sm:hidden"
            />

            {/* Slide-in Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[400px] bg-white z-[60] shadow-2xl sm:hidden"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#E5E5E5]">
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2 text-[#5B5F6B]"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span className="font-semibold text-[#1A1A2E]">Overview</span>
                </button>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#F9F9F9] transition-colors"
                >
                  <X className="w-6 h-6 text-[#1A1A2E]" />
                </button>
              </div>

              {/* Menu Items */}
              <div className="p-6 space-y-3">
                {/* Content */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveBuilderTab('content');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-colors ${
                    activeBuilderTab === 'content'
                      ? 'bg-[#FDECF3] text-[#E11D48]'
                      : 'text-[#5B5F6B] hover:bg-[#F9F9F9]'
                  }`}
                >
                  <FileText className="w-5 h-5" />
                  <span>Content</span>
                </button>

                {/* ATS Analyzer */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveBuilderTab('ats');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl font-semibold transition-colors ${
                    activeBuilderTab === 'ats'
                      ? 'bg-[#12131A] text-white'
                      : 'text-[#5B5F6B] hover:bg-[#F9F9F9]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5" />
                    <span>ATS Analyzer</span>
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold text-white"
                    style={{ backgroundColor: atsAnalysis.band.color }}
                  >
                    {atsAnalysis.overallScore}/100
                  </span>
                </button>

                <div className="border-t border-[#E5E5E5] my-4"></div>

                {/* Download Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setTimeout(handleDownloadPdf, 150);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#1A1A2E] text-white px-5 py-4 rounded-xl font-bold hover:bg-[#2A2A3E] transition-colors shadow-lg cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>Download</span>
                </button>

                <div className="border-t border-[#E5E5E5] my-4"></div>

                {/* Get Shareable Link */}
                <button className="w-full flex items-center justify-center gap-2 text-[#5B5F6B] hover:bg-[#F9F9F9] px-5 py-3 rounded-xl font-semibold transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Get shareable link</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="fixed top-[68px] left-0 right-0 bottom-0 overflow-hidden no-print">
        <div className="h-full max-w-[1830px] mx-auto grid grid-cols-1 xl:grid-cols-[38%_62%] gap-6 lg:gap-10 px-3 sm:px-6">
          {/* Left Column - Editor or ATS Dashboard - Scrollable without visible scrollbar */}
          <div className="h-full overflow-y-auto pb-24 xl:pb-6 pt-6 space-y-4 scrollbar-hide">
            {activeBuilderTab === 'ats' ? (
              <ATSDashboard
                analysis={atsAnalysis}
                jobDescription={jobDescription}
                onJobDescriptionChange={setJobDescription}
                onClearJobDescription={() => setJobDescription('')}
                customKeywords={atsCustomKeywords}
                removedKeywords={atsRemovedKeywords}
                onAddKeyword={addAtsCustomKeyword}
                onRemoveKeyword={removeAtsKeyword}
                onResetKeywordOverrides={resetAtsKeywordOverrides}
                onNavigateSection={handleNavigateToSection}
              />
            ) : (
              <>
            {/* Card 1 - Personal Info */}
            <div id="personal-info" className="bg-surface rounded-2xl p-4 sm:p-6 border border-border shadow-bezel relative">
              {/* Edit Button */}
              <button 
                type="button"
                onClick={openModal}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 flex items-center justify-center rounded-full bg-ink text-white hover:bg-primary transition-colors shadow-sm z-20 cursor-pointer"
                title="Edit all personal fields"
              >
                <Pencil className="w-4 h-4" />
              </button>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                {/* Left: Form Fields */}
                <div className="flex-1 space-y-2.5 pr-10 sm:pr-0">
                  <input
                    type="text"
                    value={personalInfo.name}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full font-display text-2xl font-bold text-ink placeholder:text-ink-subtle border-none outline-none bg-transparent focus:ring-0"
                  />
                  <input
                    type="text"
                    value={personalInfo.professionalTitle}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, professionalTitle: e.target.value })}
                    placeholder="Role / Professional title"
                    className="w-full text-sm font-semibold text-primary placeholder:text-ink-subtle border-none outline-none bg-transparent focus:ring-0"
                  />

                  <div className="space-y-3">
                    <div 
                      onClick={openModal}
                      className="flex items-center gap-3 cursor-pointer hover:bg-[#F9F9F9] p-2 -mx-2 rounded-lg transition-colors"
                    >
                      <Mail className="w-5 h-5 text-[#9CA3AF]" />
                      <input
                        type="email"
                        value={personalInfo.email}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                        placeholder="Email"
                        className="flex-1 text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] border-none outline-none bg-transparent focus:ring-0 pointer-events-none"
                        readOnly
                      />
                    </div>

                    <div 
                      onClick={openModal}
                      className="flex items-center gap-3 cursor-pointer hover:bg-[#F9F9F9] p-2 -mx-2 rounded-lg transition-colors"
                    >
                      <Phone className="w-5 h-5 text-[#9CA3AF]" />
                      <input
                        type="tel"
                        value={personalInfo.phone}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                        placeholder="Phone"
                        className="flex-1 text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] border-none outline-none bg-transparent focus:ring-0 pointer-events-none"
                        readOnly
                      />
                    </div>

                    <div 
                      onClick={openModal}
                      className="flex items-center gap-3 cursor-pointer hover:bg-[#F9F9F9] p-2 -mx-2 rounded-lg transition-colors"
                    >
                      <MapPin className="w-5 h-5 text-[#9CA3AF]" />
                      <input
                        type="text"
                        value={personalInfo.address}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                        placeholder="Address"
                        className="flex-1 text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] border-none outline-none bg-transparent focus:ring-0 pointer-events-none"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Avatar */}
                <div className="shrink-0">
                  <div className="relative group">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-[110px] h-[110px] rounded-full bg-[#F1F1EF] flex items-center justify-center cursor-pointer hover:bg-[#E5E5E3] transition-colors overflow-hidden border-2 border-transparent hover:border-[#EC1E63]"
                    >
                      {personalInfo.photo ? (
                        <img
                          src={personalInfo.photo}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Camera className="w-8 h-8 text-[#9CA3AF]" />
                      )}
                    </div>
                    
                    {/* Delete Photo Button - Shows on hover when photo exists */}
                    {personalInfo.photo && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPersonalInfo({ ...personalInfo, photo: '' });
                        }}
                        className="absolute top-0 right-0 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-red-600 z-10"
                        title="Delete photo"
                      >
                        <X className="w-3.5 h-3.5 text-white" />
                      </button>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            {/* Card 2 - Summary with Entry Editor */}
            <div id="summary-section" className="bg-white rounded-2xl p-5 shadow-sm">
              {/* Header Row - Clickable to expand/collapse */}
              <button
                onClick={toggleSummaryExpanded}
                className="w-full flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <IdCard className="w-5 h-5 text-[#1A1A2E]" />
                  
                  {isEditingHeading ? (
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        value={tempHeading}
                        onChange={(e) => setTempHeading(e.target.value)}
                        className="text-sm font-bold text-[#1A1A2E] border border-[#E5E5E5] rounded px-2 py-1 outline-none focus:ring-2 focus:ring-[#EC1E63]"
                        autoFocus
                      />
                      <button
                        onClick={saveHeading}
                        className="p-1 text-green-600 hover:bg-green-50 rounded"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={cancelHeadingEdit}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="font-bold text-[#1A1A2E]">{summaryHeading}</span>
                      {isSummaryExpanded && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsEditingHeading(true);
                            setTempHeading(summaryHeading);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F1F1EF] text-[#5B5F6B] text-xs font-medium rounded-full hover:bg-[#E5E5E3] transition-colors"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit Heading</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
                {isSummaryExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#9CA3AF]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#9CA3AF]" />
                )}
              </button>

              {/* Expanded Content */}
              {isSummaryExpanded && (
                <div className="mt-4 space-y-3">
                  {/* Divider */}
                  <div className="border-t border-[#E5E5E5]"></div>

                  {/* Entry Rows */}
                  {summaryEntries.map((entry, index) => (
                    <div key={entry.id}>
                      {!entry.isEditing ? (
                        /* Entry Row - Collapsed */
                        <div className="flex items-center gap-3 p-3 hover:bg-[#F9F9F9] rounded-lg transition-colors">
                          <GripVertical className="w-5 h-5 text-[#9CA3AF] cursor-grab" />
                          <button
                            onClick={() => toggleEntryEdit(entry.id)}
                            className="flex-1 text-left font-bold text-[#1A1A2E] text-sm"
                          >
                            {entry.content 
                              ? entry.content.replace(/<[^>]*>/g, '').substring(0, 50) + (entry.content.replace(/<[^>]*>/g, '').length > 50 ? '...' : '')
                              : entry.label
                            }
                          </button>
                          <button
                            onClick={() => toggleEntryVisibility(entry.id)}
                            className="w-8 h-8 flex items-center justify-center bg-[#F1F1EF] rounded hover:bg-[#E5E5E3] transition-colors"
                          >
                            {entry.isHidden ? (
                              <EyeOff className="w-4 h-4 text-[#9CA3AF]" />
                            ) : (
                              <Eye className="w-4 h-4 text-[#9CA3AF]" />
                            )}
                          </button>
                        </div>
                      ) : (
                        /* Entry Editor - Expanded In-Place */
                        <div className="border border-[#E5E5E5] rounded-xl p-5 space-y-4">
                          {/* Editor Header */}
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-[#1A1A2E]">Edit Entry</h3>
                            <div className="flex items-center gap-2">
                              <button className="inline-flex items-center gap-1.5 text-[#9CA3AF] hover:text-[#1A1A2E] text-xs transition-colors">
                                <Lightbulb className="w-4 h-4" />
                                <span>Get Tips</span>
                              </button>
                              <button
                                onClick={() => toggleEntryVisibility(entry.id)}
                                className="w-8 h-8 flex items-center justify-center bg-[#F1F1EF] rounded hover:bg-[#E5E5E3] transition-colors"
                              >
                                {entry.isHidden ? (
                                  <EyeOff className="w-4 h-4 text-[#9CA3AF]" />
                                ) : (
                                  <Eye className="w-4 h-4 text-[#9CA3AF]" />
                                )}
                              </button>
                              <button
                                onClick={() => deleteEntry(entry.id)}
                                className="w-8 h-8 flex items-center justify-center bg-[#F1F1EF] rounded hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-[#9CA3AF] hover:text-red-500" />
                              </button>
                            </div>
                          </div>

                          {/* Field Label */}
                          <div>
                            <label className="block text-xs font-bold text-[#1A1A2E] mb-2">
                              Professional Summary
                            </label>

                            {/* Rich Text Toolbar */}
                            <div className="bg-[#F1F1EF] rounded-t-lg p-2 flex items-center gap-1 border-b border-[#E5E5E5]">
                              <button 
                                onClick={() => applyFormatting('bold')}
                                className="p-2 hover:bg-white rounded transition-colors"
                                type="button"
                              >
                                <Bold className="w-4 h-4 text-[#5B5F6B]" />
                              </button>
                              <button 
                                onClick={() => applyFormatting('italic')}
                                className="p-2 hover:bg-white rounded transition-colors"
                                type="button"
                              >
                                <Italic className="w-4 h-4 text-[#5B5F6B]" />
                              </button>
                              <button 
                                onClick={() => applyFormatting('underline')}
                                className="p-2 hover:bg-white rounded transition-colors"
                                type="button"
                              >
                                <Underline className="w-4 h-4 text-[#5B5F6B]" />
                              </button>
                              <button 
                                onClick={() => applyFormatting('insertUnorderedList')}
                                className="p-2 hover:bg-white rounded transition-colors"
                                type="button"
                              >
                                <List className="w-4 h-4 text-[#5B5F6B]" />
                              </button>
                              <button 
                                onClick={insertLink}
                                className="p-2 hover:bg-white rounded transition-colors"
                                type="button"
                              >
                                <Link2 className="w-4 h-4 text-[#5B5F6B]" />
                              </button>
                              
                              <div className="w-px h-6 bg-[#E5E5E5] mx-1"></div>
                              
                              <button 
                                onClick={() => applyAlignment(entry.id, 'left')}
                                className={`p-2 rounded transition-colors ${
                                  currentAlignment === 'left' 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'hover:bg-white text-[#5B5F6B]'
                                }`}
                                type="button"
                              >
                                <AlignLeft className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => applyAlignment(entry.id, 'center')}
                                className={`p-2 rounded transition-colors ${
                                  currentAlignment === 'center' 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'hover:bg-white text-[#5B5F6B]'
                                }`}
                                type="button"
                              >
                                <AlignCenter className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => applyAlignment(entry.id, 'right')}
                                className={`p-2 rounded transition-colors ${
                                  currentAlignment === 'right' 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'hover:bg-white text-[#5B5F6B]'
                                }`}
                                type="button"
                              >
                                <AlignRight className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => applyAlignment(entry.id, 'justify')}
                                className={`p-2 rounded transition-colors ${
                                  currentAlignment === 'justify' 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'hover:bg-white text-[#5B5F6B]'
                                }`}
                                type="button"
                              >
                                <AlignJustify className="w-4 h-4" />
                              </button>
                            </div>

                            {/* ContentEditable Rich Text Area */}
                            <RichTextEditor 
                              entryId={entry.id}
                              initialContent={entry.content}
                              onContentChange={handleContentEdit}
                            />
                          </div>

                          {/* AI Assist Row */}
                          <div className="flex items-center gap-3">
                            <Bot className="w-5 h-5 text-purple-600" />
                            <div className="flex flex-wrap gap-2">
                              <button className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-medium rounded-full hover:bg-purple-100 transition-colors">
                                Improve Writing
                              </button>
                              <button className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-medium rounded-full hover:bg-purple-100 transition-colors">
                                Grammar Check
                              </button>
                              <button className="px-3 py-1.5 bg-purple-50 text-purple-700 text-xs font-medium rounded-full hover:bg-purple-100 transition-colors">
                                Shorter
                              </button>
                            </div>
                          </div>

                          {/* Done Button */}
                          <button
                            onClick={() => toggleEntryEdit(entry.id)}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC1E63] to-[#FF6B4A] text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
                          >
                            <Check className="w-5 h-5" />
                            <span>Done</span>
                          </button>
                        </div>
                      )}

                      {/* Divider between entries */}
                      {index < summaryEntries.length - 1 && (
                        <div className="border-t border-[#E5E5E5] my-2"></div>
                      )}
                    </div>
                  ))}

                  {/* Divider before Add Entry */}
                  <div className="border-t border-[#E5E5E5]"></div>

                  {/* Add Entry Row */}
                  <div className="flex items-center justify-between p-2">
                    <button
                      onClick={addSummaryEntry}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border-2 border-[#E5E5E5] text-[#1A1A2E] font-bold text-sm rounded-full hover:border-[#1A1A2E] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Entry</span>
                    </button>
                    <button
                      onClick={() => setSummaryEntries([])}
                      className="ml-3 w-8 h-8 flex items-center justify-center bg-[#F1F1EF] rounded hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-[#9CA3AF] hover:text-red-500" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Add Content Button - Desktop Only */}
            <button 
              type="button"
              onClick={openAddContentModal}
              className="hidden xl:flex w-full items-center justify-center gap-2 bg-ink hover:bg-primary text-white font-semibold py-3.5 rounded-full shadow-ambient transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Section</span>
            </button>

            {/* Dynamic Sections */}
            <div id="content-editor" className="space-y-4">
              {sections.map((section) => (
                <div key={section.id} id={section.type === 'skills' ? 'section-skills' : `section-${section.type}`}>
                  <DynamicSectionCard
                    section={section}
                    sectionFields={sectionFields}
                    onUpdate={(updatedSection) => {
                      setSections(sections.map(s => s.id === section.id ? updatedSection : s));
                    }}
                    onDelete={() => {
                      setSections(sections.filter(s => s.id !== section.id));
                      setAddedSections(addedSections.filter(id => id !== section.type));
                    }}
                  />
                </div>
              ))}
            </div>
              </>
            )}
          </div>

          {/* Right Column - Live Preview (Outer wrapper) */}
          {/* Desktop: Always visible, Mobile: Toggle with button */}
          <div className={`${showMobilePreview ? 'fixed inset-0 z-50 bg-bg overflow-auto xl:relative xl:inset-auto xl:z-auto' : 'hidden'} xl:flex xl:h-full xl:overflow-y-auto justify-center pt-6 pb-6 px-3 sm:px-0 scrollbar-hide`}>
            {/* Mobile Close Button */}
            <button
              onClick={() => setShowMobilePreview(false)}
              className="xl:hidden fixed top-4 right-4 z-50 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg"
            >
              <X className="w-5 h-5 text-[#1A1A2E]" />
            </button>

            {/* Live Template Preview synced in real time with editor state */}
            <div className="w-full max-w-[800px] mx-auto mt-4 xl:mt-0 no-print">
              <div className="bg-white rounded-2xl shadow-ambient border border-border overflow-hidden">
                <ResumePreview template={template} resume={liveResumeData} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Print-Only 1-Page A4 Export Target */}
      <div ref={previewDomRef} className="print-resume-root hidden" aria-hidden="true">
        <div
          style={{
            width: '800px',
            height: '1131px',
            transform: 'scale(0.992)',
            transformOrigin: 'top left',
          }}
        >
          <ResumeDocument template={template} resume={liveResumeData} />
        </div>
      </div>

      {/* Mobile Footer (Preview + Add Content) */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] px-4 py-3 z-40 safe-area-inset-bottom">
        <div className="flex items-center gap-3">
          {/* Preview Button (Left) */}
          <button
            onClick={() => setShowMobilePreview(true)}
            className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-[#E5E5E5] text-[#1A1A2E] font-bold py-3.5 rounded-xl hover:border-[#1A1A2E] transition-colors active:scale-95"
          >
            <Eye className="w-5 h-5" />
            <span>Preview</span>
          </button>

          {/* Add Content Button (Right) */}
          <button
            onClick={openAddContentModal}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC1E63] to-[#FF6B4A] text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span>Add Content</span>
          </button>
        </div>
      </div>

      {/* Edit Personal Details Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/50 z-50"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden pointer-events-auto flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 sm:p-8 border-b border-[#E5E5E5]">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">Edit Personal Details</h2>
                  <button className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#1A1A2E] transition-colors text-xs sm:text-sm">
                    <Lightbulb className="w-4 h-4" />
                    <span className="hidden sm:inline">Get Tips</span>
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-8">
                  <div className="space-y-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Full name
                      </label>
                      <input
                        type="text"
                        value={personalInfo.name}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                        placeholder="Enter your title, first- and last name"
                        className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                      />
                    </div>

                    {/* Professional Title */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Professional title
                      </label>
                      <input
                        type="text"
                        value={personalInfo.professionalTitle}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, professionalTitle: e.target.value })}
                        placeholder="Target position or current role"
                        className="w-full px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Email
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="email"
                          value={personalInfo.email}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                          placeholder="Enter email"
                          className="flex-1 px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                        />
                        <button className="p-2 text-[#9CA3AF] hover:text-[#1A1A2E] transition-colors">
                          <MoveVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Phone
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="tel"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                          placeholder="Enter Phone"
                          className="flex-1 px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                        />
                        <button className="p-2 text-[#9CA3AF] hover:text-[#1A1A2E] transition-colors">
                          <MoveVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Location
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={personalInfo.address}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                          placeholder="City, Country"
                          className="flex-1 px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                        />
                        <button className="p-2 text-[#9CA3AF] hover:text-[#1A1A2E] transition-colors">
                          <MoveVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Added Optional Fields */}
                    {addedFields.map((fieldId) => {
                      const field = optionalFields.find((f) => f.id === fieldId);
                      if (!field) return null;
                      
                      return (
                        <div key={fieldId}>
                          <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                            {field.label}
                          </label>
                          <div className="flex items-center gap-3">
                            <input
                              type="text"
                              value={personalInfo[fieldId]}
                              onChange={(e) => setPersonalInfo({ ...personalInfo, [fieldId]: e.target.value })}
                              placeholder={field.placeholder}
                              className="flex-1 px-4 py-3 bg-[#F1F1EF] border-none rounded-lg text-sm text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63]"
                            />
                            <button 
                              onClick={() => setAddedFields(addedFields.filter(f => f !== fieldId))}
                              className="p-2 text-[#9CA3AF] hover:text-red-500 transition-colors"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Photo Upload */}
                    <div>
                      <label className="block text-sm font-medium text-[#1A1A2E] mb-2">
                        Photo
                      </label>
                      <div className="relative group inline-block">
                        <div
                          onClick={() => modalFileInputRef.current?.click()}
                          className="w-[100px] h-[100px] rounded-full bg-[#F1F1EF] flex items-center justify-center cursor-pointer hover:bg-[#E5E5E3] transition-colors overflow-hidden border-2 border-transparent hover:border-[#EC1E63]"
                        >
                          {personalInfo.photo ? (
                            <img
                              src={personalInfo.photo}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Camera className="w-8 h-8 text-[#9CA3AF]" />
                          )}
                        </div>
                        
                        {/* Delete Photo Button - Shows on hover when photo exists */}
                        {personalInfo.photo && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPersonalInfo({ ...personalInfo, photo: '' });
                            }}
                            className="absolute top-0 right-0 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-red-600 z-10"
                            title="Delete photo"
                          >
                            <X className="w-3.5 h-3.5 text-white" />
                          </button>
                        )}
                      </div>
                      <input
                        ref={modalFileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>

                    {/* Add Details Section */}
                    <div>
                      <h3 className="text-sm font-bold text-[#1A1A2E] mb-3">Add details</h3>
                      <div className="flex flex-wrap gap-2">
                        {optionalFields
                          .filter((field) => !addedFields.includes(field.id))
                          .slice(0, showMoreFields ? undefined : 7)
                          .map((field) => {
                            const Icon = field.icon;
                            return (
                              <button
                                key={field.id}
                                onClick={() => handleAddField(field.id)}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#F1F1EF] rounded-full text-sm font-medium text-[#1A1A2E] hover:bg-[#E5E5E3] transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                                <span>{field.label}</span>
                              </button>
                            );
                          })}
                        
                        {!showMoreFields && optionalFields.filter((field) => !addedFields.includes(field.id)).length > 7 && (
                          <button
                            onClick={() => setShowMoreFields(true)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-[#1A1A2E] rounded-full text-sm font-bold text-[#1A1A2E] hover:bg-[#F9F9F9] transition-colors"
                          >
                            <span>Show More</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-4 sm:p-6 border-t border-[#E5E5E5]">
                  <button
                    onClick={closeModal}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC1E63] to-[#FF6B4A] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
                  >
                    <Check className="w-5 h-5" />
                    <span>Done</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Add Content Modal */}
      <AnimatePresence>
        {isAddContentOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={closeAddContentModal}
              className="fixed inset-0 bg-black/45 z-[60]"
            />

            {/* Modal Panel */}
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ 
                  duration: 0.22, 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className="bg-white rounded-2xl w-full max-w-[1140px] max-h-[88vh] overflow-hidden pointer-events-auto flex flex-col shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-8 border-b border-[#E5E5E5] gap-4">
                  <h2 className="text-2xl sm:text-[32px] font-bold text-[#1A1A2E]">Add content</h2>
                  
                  {/* Right: Already have resume callout - Now visible on mobile */}
                  <div className="w-full sm:w-auto flex items-center gap-3 sm:gap-4 bg-[#EDEBFB] rounded-2xl p-3 sm:p-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-[#DCD6F7] rounded-lg shrink-0">
                      <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-[#5B4FCF]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[#1A1A2E] text-xs sm:text-sm">Already have a resume?</p>
                      <p className="text-[10px] sm:text-xs text-[#6B7280] mt-0.5">Import it to prefill your content.</p>
                    </div>
                    <button className="bg-[#5B4FCF] text-white font-bold px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-[#4A3FB5] transition-all duration-150 active:scale-[0.97] text-xs sm:text-sm whitespace-nowrap">
                      Import
                    </button>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={closeAddContentModal}
                    className="absolute top-4 right-4 sm:relative sm:top-auto sm:right-auto w-10 h-10 flex items-center justify-center border border-[#E5E5E5] rounded-lg hover:bg-[#F3F3F1] transition-colors duration-150"
                  >
                    <X className="w-5 h-5 text-[#1A1A2E]" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-8">
                  {!isCustomSectionMode ? (
                    /* Section Grid */
                    <motion.div 
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                      initial="hidden"
                      animate="visible"
                    >
                      {availableSections.map((section, index) => {
                        const Icon = section.icon;
                        const isAdded = addedSections.includes(section.id);
                        
                        return (
                          <motion.button
                            key={section.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ 
                              duration: 0.25,
                              delay: index * 0.025,
                              ease: 'easeOut'
                            }}
                            whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSectionClick(section.id, section.label)}
                            className={`relative text-left p-5 rounded-xl transition-all duration-150 ${
                              section.isCustom
                                ? 'border-2 border-dashed border-[#9CA3AF] bg-white hover:bg-[#F9F9F9]'
                                : 'bg-[#F3F3F1] hover:bg-[#EAEAE8]'
                            }`}
                          >
                            {/* Checkmark Badge for added sections */}
                            {isAdded && !section.isCustom && (
                              <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ 
                                  type: 'spring',
                                  stiffness: 500,
                                  damping: 15
                                }}
                                className="absolute top-3 right-3 w-6 h-6 bg-[#1A1A2E] rounded-full flex items-center justify-center"
                              >
                                <Check className="w-4 h-4 text-white" />
                              </motion.div>
                            )}

                            <div className="flex items-center gap-2 mb-2">
                              <Icon className="w-5 h-5 text-[#1A1A2E]" />
                              <span className="font-bold text-[#1A1A2E]">{section.label}</span>
                            </div>
                            <p className="text-[13px] text-[#6B7280] leading-relaxed">
                              {section.description}
                            </p>
                          </motion.button>
                        );
                      })}
                    </motion.div>
                  ) : (
                    /* Custom Section Name Input */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="max-w-md mx-auto py-12 space-y-6"
                    >
                      <h3 className="text-2xl font-bold text-[#1A1A2E] text-center">
                        Name your custom section
                      </h3>
                      <input
                        type="text"
                        value={customSectionName}
                        onChange={(e) => setCustomSectionName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSection()}
                        placeholder="e.g., Volunteer Work, Hobbies, etc."
                        className="w-full px-4 py-3 bg-[#F1F1EF] border-2 border-[#E5E5E5] rounded-lg text-[#1A1A2E] placeholder:text-[#B7B7B7] outline-none focus:ring-2 focus:ring-[#EC1E63] focus:border-transparent"
                        autoFocus
                      />
                      <button
                        onClick={handleAddCustomSection}
                        disabled={!customSectionName.trim()}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#EC1E63] to-[#FF6B4A] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Check className="w-5 h-5" />
                        <span>Done</span>
                      </button>
                      <button
                        onClick={() => setIsCustomSectionMode(false)}
                        className="w-full text-[#6B7280] hover:text-[#1A1A2E] transition-colors text-sm"
                      >
                        ← Back to sections
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
