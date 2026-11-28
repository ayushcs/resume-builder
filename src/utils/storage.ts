import {
  DEFAULT_SETTINGS,
  EMPTY_RESUME,
  SAMPLE_RESUME,
} from '../data/defaults';
import type { ResumeData, ResumeSettings } from '../types/resume';

export const RESUME_STORAGE_KEY = 'resumeforge_data_v1';
export const SETTINGS_STORAGE_KEY = 'resumeforge_settings_v1';

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function getBrowserStorage(customStorage?: StorageLike): StorageLike | null {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function normalizeResumeData(raw: unknown): ResumeData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(EMPTY_RESUME);
  }

  const candidate = raw as Partial<ResumeData>;
  const personal = candidate.personal ?? ({} as Partial<ResumeData['personal']>);

  return {
    personal: {
      fullName: typeof personal.fullName === 'string' ? personal.fullName : '',
      jobTitle: typeof personal.jobTitle === 'string' ? personal.jobTitle : '',
      email: typeof personal.email === 'string' ? personal.email : '',
      phone: typeof personal.phone === 'string' ? personal.phone : '',
      location: typeof personal.location === 'string' ? personal.location : '',
      website: typeof personal.website === 'string' ? personal.website : '',
      linkedin: typeof personal.linkedin === 'string' ? personal.linkedin : '',
      github: typeof personal.github === 'string' ? personal.github : '',
      summary: typeof personal.summary === 'string' ? personal.summary : '',
      photoUrl: typeof personal.photoUrl === 'string' ? personal.photoUrl : '',
    },
    experience: Array.isArray(candidate.experience)
      ? candidate.experience.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `exp-${idx}-${Date.now()}`,
          role: typeof item?.role === 'string' ? item.role : '',
          company: typeof item?.company === 'string' ? item.company : '',
          location: typeof item?.location === 'string' ? item.location : '',
          startDate: typeof item?.startDate === 'string' ? item.startDate : '',
          endDate: typeof item?.endDate === 'string' ? item.endDate : '',
          current: Boolean(item?.current),
          highlights: Array.isArray(item?.highlights)
            ? item.highlights.filter((h): h is string => typeof h === 'string')
            : [],
        }))
      : [],
    education: Array.isArray(candidate.education)
      ? candidate.education.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `edu-${idx}-${Date.now()}`,
          degree: typeof item?.degree === 'string' ? item.degree : '',
          institution:
            typeof item?.institution === 'string' ? item.institution : '',
          location: typeof item?.location === 'string' ? item.location : '',
          startDate: typeof item?.startDate === 'string' ? item.startDate : '',
          endDate: typeof item?.endDate === 'string' ? item.endDate : '',
          details: typeof item?.details === 'string' ? item.details : '',
        }))
      : [],
    projects: Array.isArray(candidate.projects)
      ? candidate.projects.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `proj-${idx}-${Date.now()}`,
          name: typeof item?.name === 'string' ? item.name : '',
          link: typeof item?.link === 'string' ? item.link : '',
          techStack: typeof item?.techStack === 'string' ? item.techStack : '',
          description:
            typeof item?.description === 'string' ? item.description : '',
        }))
      : [],
    skills: Array.isArray(candidate.skills)
      ? candidate.skills.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `skill-${idx}-${Date.now()}`,
          category: typeof item?.category === 'string' ? item.category : '',
          items: Array.isArray(item?.items)
            ? item.items.filter((s): s is string => typeof s === 'string')
            : [],
        }))
      : [],
    certifications: Array.isArray(candidate.certifications)
      ? candidate.certifications.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `cert-${idx}-${Date.now()}`,
          name: typeof item?.name === 'string' ? item.name : '',
          issuer: typeof item?.issuer === 'string' ? item.issuer : '',
          year: typeof item?.year === 'string' ? item.year : '',
        }))
      : [],
    interests: Array.isArray(candidate.interests)
      ? candidate.interests.filter((s): s is string => typeof s === 'string')
      : [],
  };
}

export function loadResumeData(customStorage?: StorageLike): ResumeData {
  const storage = getBrowserStorage(customStorage);
  if (!storage) return structuredClone(SAMPLE_RESUME);

  try {
    const raw = storage.getItem(RESUME_STORAGE_KEY);
    if (raw === null) {
      return structuredClone(SAMPLE_RESUME);
    }
    return normalizeResumeData(JSON.parse(raw));
  } catch {
    return structuredClone(SAMPLE_RESUME);
  }
}

export function saveResumeData(
  data: ResumeData,
  customStorage?: StorageLike
): boolean {
  const storage = getBrowserStorage(customStorage);
  if (!storage) return false;
  try {
    storage.setItem(RESUME_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function loadResumeSettings(
  customStorage?: StorageLike
): ResumeSettings {
  const storage = getBrowserStorage(customStorage);
  if (!storage) return { ...DEFAULT_SETTINGS };

  try {
    const raw = storage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<ResumeSettings>;
    return {
      template:
        parsed.template === 'classic' ||
        parsed.template === 'modern' ||
        parsed.template === 'minimal' ||
        parsed.template === 'tech' ||
        parsed.template === 'executive'
          ? parsed.template
          : DEFAULT_SETTINGS.template,
      accentColor:
        typeof parsed.accentColor === 'string' && parsed.accentColor.startsWith('#')
          ? parsed.accentColor
          : DEFAULT_SETTINGS.accentColor,
      paperSize:
        parsed.paperSize === 'a4' || parsed.paperSize === 'letter'
          ? parsed.paperSize
          : DEFAULT_SETTINGS.paperSize,
      fontScale:
        parsed.fontScale === 'sm' ||
        parsed.fontScale === 'md' ||
        parsed.fontScale === 'lg'
          ? parsed.fontScale
          : DEFAULT_SETTINGS.fontScale,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveResumeSettings(
  settings: ResumeSettings,
  customStorage?: StorageLike
): boolean {
  const storage = getBrowserStorage(customStorage);
  if (!storage) return false;
  try {
    storage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export interface ImportedBundle {
  data: ResumeData;
  settings?: Partial<ResumeSettings>;
}

export function parseImportedJson(jsonText: string): ImportedBundle {
  const parsed = JSON.parse(jsonText) as unknown;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure.');
  }

  const record = parsed as Record<string, unknown>;
  if ('data' in record && record.data && typeof record.data === 'object') {
    return {
      data: normalizeResumeData(record.data),
      settings:
        record.settings && typeof record.settings === 'object'
          ? (record.settings as Partial<ResumeSettings>)
          : undefined,
    };
  }

  if ('personal' in record || 'experience' in record || 'education' in record) {
    return { data: normalizeResumeData(record) };
  }

  throw new Error('JSON does not look like a ResumeForge backup file.');
}

export function slugifyFilename(name: string, fallback = 'resume'): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback;
}

export function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
