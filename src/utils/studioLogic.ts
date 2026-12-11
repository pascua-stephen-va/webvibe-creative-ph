export type ThemeMode = 'light' | 'dark';

export interface LocalStudioClock {
  time: string;
  city: string;
  fullLabel: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  location: string;
  service: string;
  budget: string;
  message: string;
}

export interface EnquiryFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function resolveInitialTheme(
  savedTheme: string | null | undefined,
  prefersDark = false
): ThemeMode {
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function extractCityFromTimeZone(timeZone: string | undefined): string {
  if (!timeZone || typeof timeZone !== 'string') {
    return 'Local';
  }
  const trimmed = timeZone.trim();
  if (!trimmed || trimmed === 'UTC' || trimmed === 'Etc/UTC' || trimmed === 'GMT') {
    return 'UTC';
  }
  const segments = trimmed.split('/').filter(Boolean);
  const rawCity = segments[segments.length - 1] ?? trimmed;
  return rawCity.replace(/_/g, ' ');
}

export function formatLocalStudioTime(
  date: Date,
  timeZone?: string,
  cityOverride?: string | null
): LocalStudioClock {
  const resolvedTz =
    timeZone ??
    (typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'UTC');

  let formattedTime: string;
  try {
    formattedTime = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: resolvedTz,
    }).format(date);
  } catch {
    formattedTime = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC',
    }).format(date);
  }

  const trimmedOverride = cityOverride?.trim();
  const city = trimmedOverride || extractCityFromTimeZone(resolvedTz);
  return {
    time: formattedTime,
    city,
    fullLabel: `${formattedTime} · ${city}`,
  };
}

export interface ReverseGeocodePayload {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
  address?: {
    city?: string;
    town?: string;
    municipality?: string;
    village?: string;
    county?: string;
    state?: string;
  };
}

export function parseReverseGeocodeCity(
  payload: ReverseGeocodePayload | null | undefined
): string | null {
  if (!payload || typeof payload !== 'object') return null;

  const candidates = [
    payload.city,
    payload.locality,
    payload.address?.city,
    payload.address?.town,
    payload.address?.municipality,
    payload.address?.village,
    payload.principalSubdivision,
    payload.address?.state,
    payload.address?.county,
    payload.countryName,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }

  return null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ValidatableEnquiryField = 'name' | 'email' | 'message';

export function validateEnquiryField(
  field: ValidatableEnquiryField,
  value: string
): string | undefined {
  const trimmed = value.trim();

  if (field === 'name') {
    if (!trimmed) return 'Please enter your name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    return undefined;
  }

  if (field === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
    return undefined;
  }

  if (field === 'message') {
    if (!trimmed) return 'Tell us briefly what you are looking to build.';
    if (trimmed.length < 10) return 'Please share at least a sentence about your project.';
    return undefined;
  }

  return undefined;
}

export function validateEnquiryForm(data: EnquiryFormData): {
  isValid: boolean;
  errors: EnquiryFormErrors;
} {
  const errors: EnquiryFormErrors = {};

  const nameError = validateEnquiryField('name', data.name);
  if (nameError) errors.name = nameError;

  const emailError = validateEnquiryField('email', data.email);
  if (emailError) errors.email = emailError;

  const messageError = validateEnquiryField('message', data.message);
  if (messageError) errors.message = messageError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface CallDayOption {
  id: string;
  label: string;
  shortLabel: string;
}

export function getUpcomingCallDays(fromDate: Date, count = 4): CallDayOption[] {
  const days: CallDayOption[] = [];
  const cursor = new Date(fromDate.getTime());

  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const id = cursor.toISOString().slice(0, 10);
    const label = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(cursor);
    const shortLabel = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      day: 'numeric',
    }).format(cursor);

    days.push({ id, label, shortLabel });
  }

  return days;
}

export function validateCallBooking(input: {
  day: string;
  slot: string;
  email: string;
}): { isValid: boolean; error?: string } {
  if (!input.day.trim() || !input.slot.trim()) {
    return { isValid: false, error: 'Please choose a day and time slot.' };
  }
  const normalized = input.email.trim();
  if (!normalized || !EMAIL_PATTERN.test(normalized)) {
    return { isValid: false, error: 'Enter a valid email to receive your calendar invite.' };
  }
  return { isValid: true };
}

export function buildEnquiryPlainText(data: EnquiryFormData): string {
  const location = data.location.trim() || 'Remote / Worldwide';
  const lines = [
    'Hi WebVibe Creative PH,',
    '',
    'I would like to start a project enquiry with the details below:',
    '',
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Service: ${data.service.trim()}`,
    `Estimated Budget: ${data.budget.trim()}`,
    `City / Time Zone: ${location}`,
    '',
    'Project Brief:',
    data.message.trim(),
  ];
  return lines.join('\n');
}

export function buildEnquiryMailtoUrl(
  recipientEmail: string,
  data: EnquiryFormData
): string {
  const subject = `Project Enquiry: ${data.service.trim()} — ${data.name.trim()}`;
  const body = buildEnquiryPlainText(data);
  return `mailto:${recipientEmail.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  replyto: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  location: string;
  message: string;
  botcheck: boolean;
}

export interface Web3FormsSubmitResult {
  ok: boolean;
  reason?: 'missing-key' | 'http-error' | 'api-error' | 'network-error';
}

export function buildWeb3FormsPayload(
  accessKey: string,
  data: EnquiryFormData,
  botcheck = false
): Web3FormsPayload {
  return {
    access_key: accessKey.trim(),
    subject: `New WebVibe Creative PH Inquiry from ${data.name.trim()}`,
    from_name: 'WebVibe Creative PH',
    replyto: data.email.trim(),
    name: data.name.trim(),
    email: data.email.trim(),
    service: data.service.trim(),
    budget: data.budget.trim(),
    location: data.location.trim() || 'Remote / Worldwide',
    message: data.message.trim(),
    botcheck,
  };
}

export async function submitWeb3FormsEnquiry(
  accessKey: string | undefined,
  data: EnquiryFormData,
  botcheck = false,
  fetchImpl: typeof fetch = fetch
): Promise<Web3FormsSubmitResult> {
  const trimmedKey = accessKey?.trim();
  if (!trimmedKey) {
    return { ok: false, reason: 'missing-key' };
  }

  const payload = buildWeb3FormsPayload(trimmedKey, data, botcheck);

  try {
    const response = await fetchImpl(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { ok: false, reason: 'http-error' };
    }

    const body = (await response.json()) as { success?: boolean } | null;
    if (body && body.success === true) {
      return { ok: true };
    }

    return { ok: false, reason: 'api-error' };
  } catch {
    return { ok: false, reason: 'network-error' };
  }
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'work' }
  | { view: 'case-study'; slug: string }
  | { view: 'not-found'; path: string };

export function normalizeBasePath(baseUrl = '/'): string {
  const trimmed = baseUrl.trim();
  if (!trimmed || trimmed === '/' || trimmed === './' || trimmed === '.') {
    return '/';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function stripBasePath(pathname: string, baseUrl = '/'): string {
  const base = normalizeBasePath(baseUrl);
  let relative = pathname || '/';

  if (base !== '/') {
    const baseNoTrailing = base.slice(0, -1);
    if (relative === baseNoTrailing || relative === base) {
      return '/';
    }
    if (relative.startsWith(base)) {
      relative = relative.slice(base.length - 1);
    }
  }

  if (!relative.startsWith('/')) {
    relative = `/${relative}`;
  }

  if (relative.length > 1 && relative.endsWith('/')) {
    relative = relative.slice(0, -1);
  }

  return relative || '/';
}

export function parseAppRoute(pathname: string, baseUrl = '/'): AppRoute {
  const cleanPath = stripBasePath(pathname, baseUrl);

  if (cleanPath === '/' || cleanPath === '/index.html') {
    return { view: 'home' };
  }

  if (cleanPath === '/work') {
    return { view: 'work' };
  }

  if (cleanPath.startsWith('/work/')) {
    const slug = cleanPath.slice('/work/'.length);
    if (slug && !slug.includes('/')) {
      return { view: 'case-study', slug: decodeURIComponent(slug) };
    }
  }

  return { view: 'not-found', path: cleanPath };
}

export function buildAppPath(routePath: string, baseUrl = '/', hash?: string): string {
  const base = normalizeBasePath(baseUrl);
  const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;

  let fullPath: string;
  if (cleanRoute === '/') {
    fullPath = base;
  } else {
    fullPath = base === '/' ? cleanRoute : `${base.slice(0, -1)}${cleanRoute}`;
  }

  if (hash) {
    const normalizedHash = hash.startsWith('#') ? hash : `#${hash}`;
    return `${fullPath}${normalizedHash}`;
  }

  return fullPath;
}

export function filterProjectsByCategory<T extends { filterCategory: string }>(
  projects: readonly T[],
  category: string
): T[] {
  if (!category || category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.filterCategory === category);
}

export function getFeaturedProjects<T extends { featured: boolean }>(
  projects: readonly T[]
): T[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug<T extends { slug: string }>(
  projects: readonly T[],
  slug: string
): T | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects<T extends { slug: string }>(
  projects: readonly T[],
  slug: string
): { previous: T | null; next: T | null } {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length <= 1) {
    return { previous: null, next: null };
  }
  const previous = projects[(index - 1 + projects.length) % projects.length] ?? null;
  const next = projects[(index + 1) % projects.length] ?? null;
  return { previous, next };
}

export type NavKey = 'home' | 'studio' | 'work' | 'services' | 'process' | 'contact';

export function resolveActiveNavKey(
  view: AppRoute['view'],
  activeHomeSection: string
): NavKey | null {
  if (view === 'work' || view === 'case-study') {
    return 'work';
  }
  if (view === 'not-found') {
    return null;
  }

  switch (activeHomeSection) {
    case 'studio':
      return 'studio';
    case 'services':
      return 'services';
    case 'process':
    case 'faq':
      return 'process';
    case 'contact':
      return 'contact';
    default:
      return 'home';
  }
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
}

export interface CaseStudySeoInput {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
}

export function buildCanonicalUrl(siteOrigin: string, routePath: string): string {
  const cleanOrigin = siteOrigin.replace(/\/+$/, '');
  const cleanPath = routePath === '/' ? '/' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function getRouteSeoMeta(
  route: AppRoute,
  studies: readonly CaseStudySeoInput[],
  siteOrigin = 'https://webvi.be'
): RouteSeoMeta {
  if (route.view === 'work') {
    return {
      title: 'Work — WebVibe Creative PH',
      description:
        'Explore 8 live web applications, financial portals, AI workflow tools, and custom websites designed and engineered by WebVibe Creative PH.',
      canonicalUrl: buildCanonicalUrl(siteOrigin, '/work'),
      ogType: 'website',
    };
  }

  if (route.view === 'case-study') {
    const matched = studies.find((item) => item.slug === route.slug);
    if (matched) {
      return {
        title: `${matched.title} — WebVibe Creative PH`,
        description: matched.shortDescription,
        canonicalUrl: buildCanonicalUrl(siteOrigin, `/work/${matched.slug}`),
        ogType: 'article',
      };
    }
    return {
      title: 'Page Not Found — WebVibe Creative PH',
      description:
        'The requested case study could not be found. Browse live builds and capabilities from WebVibe Creative PH.',
      canonicalUrl: buildCanonicalUrl(siteOrigin, `/work/${route.slug}`),
      ogType: 'website',
    };
  }

  if (route.view === 'not-found') {
    return {
      title: 'Page Not Found — WebVibe Creative PH',
      description:
        'The requested page could not be found on WebVibe Creative PH. Explore our live web builds or start a project.',
      canonicalUrl: buildCanonicalUrl(siteOrigin, route.path),
      ogType: 'website',
    };
  }

  return {
    title: 'WebVibe Creative PH — Boutique Web Design & Development Agency',
    description:
      'WebVibe Creative PH designs and engineers custom websites, client portals, and interactive web applications for ambitious founders and service teams worldwide.',
    canonicalUrl: buildCanonicalUrl(siteOrigin, '/'),
    ogType: 'website',
  };
}
