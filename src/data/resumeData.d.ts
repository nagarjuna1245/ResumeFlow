export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface Contact {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
}

export interface Resume {
  id: string;
  name: string;
  title: string;
  category: string;
  seniority: 'Entry' | 'Junior' | 'Mid' | 'Senior' | 'Executive';
  contact: Contact;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
}

export declare const resumeData: Resume[];
export declare const mockResumes: Resume[];
