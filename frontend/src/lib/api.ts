const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
};

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: '요청 실패' }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{ accessToken: string; user: { id: number; email: string; role: string } }>(
        '/auth/login',
        { method: 'POST', body: { email, password } },
      ),
    registerStudent: (body: {
      name: string;
      birthDate?: string;
      gender?: string;
      phone: string;
      email: string;
      region?: string;
      address?: string;
      password: string;
      footSizeMm?: number;
      topSize?: string;
    }) =>
      request<{ accessToken: string; user: { id: number; email: string; role: string } }>(
        '/auth/register',
        { method: 'POST', body },
      ),
  },
  notices: {
    list: () => request<import('./types').Notice[]>('/notices'),
    get: (id: number) => request<import('./types').Notice>(`/notices/${id}`),
    create: (data: { title: string; content: string }, token: string) =>
      request<import('./types').Notice>('/notices', { method: 'POST', body: data, token }),
    update: (id: number, data: { title: string; content: string }, token: string) =>
      request<import('./types').Notice>(`/notices/${id}`, { method: 'PUT', body: data, token }),
    delete: (id: number, token: string) =>
      request<void>(`/notices/${id}`, { method: 'DELETE', token }),
  },
  courses: {
    list: (category?: string) =>
      request<import('./types').Course[]>(
        category ? `/courses?category=${category}` : '/courses',
      ),
    getBySlug: (slug: string) =>
      request<import('./types').Course>(`/courses/slug/${slug}`),
  },
  schedules: {
    list: (month?: string) =>
      request<import('./types').Schedule[]>(
        month ? `/schedules?month=${month}` : '/schedules',
      ),
    create: (
      data: { title: string; date: string; description?: string },
      token: string,
    ) => request<import('./types').Schedule>('/schedules', { method: 'POST', body: data, token }),
    update: (
      id: number,
      data: { title: string; date: string; description?: string },
      token: string,
    ) =>
      request<import('./types').Schedule>(`/schedules/${id}`, {
        method: 'PUT',
        body: data,
        token,
      }),
    delete: (id: number, token: string) =>
      request<void>(`/schedules/${id}`, { method: 'DELETE', token }),
  },
  applications: {
    list: (token: string) =>
      request<import('./types').Application[]>('/applications', { token }),
    delete: (id: number, token: string) =>
      request<void>(`/applications/${id}`, { method: 'DELETE', token }),
  },
  waivers: {
    create: (data: {
      name: string;
      phone: string;
      email: string;
      emergencyContact: string;
      course: string;
      footSize: string;
      topSize: string;
      agreed: boolean;
      signatureDataUrl: string;
    }) => request<import('./types').SafetyWaiver>('/waivers', { method: 'POST', body: data }),
    list: (token: string) =>
      request<import('./types').SafetyWaiver[]>('/waivers', { token }),
    delete: (id: number, token: string) =>
      request<void>(`/waivers/${id}`, { method: 'DELETE', token }),
  },
  students: {
    me: (token: string) => request<StudentProfile>('/students/me', { token }),
    update: (token: string, body: Partial<StudentProfile>) =>
      request<StudentProfile>('/students/me', { method: 'PATCH', body, token }),
  },
  consents: {
    current: (token: string) => request<ConsentPacket>('/students/consents/current', { token }),
    mine: (token: string) =>
      request<{ submission: ConsentSubmission | null }>('/students/consents/me', { token }),
    submit: (
      token: string,
      body: {
        version: string;
        agreedCodes: string[];
        isMinor: boolean;
        signatureDataUrl: string;
        healthNote?: string;
        guardianName?: string;
        guardianPhone?: string;
        guardianRelation?: string;
        guardianSignatureDataUrl?: string;
      },
    ) => request<ConsentSubmission>('/students/consents', { method: 'POST', body, token }),
  },
};

export type ConsentDocument = {
  code: string;
  title: string;
  required: boolean;
  body: string;
};

export type ConsentPacket = {
  version: string;
  documents: ConsentDocument[];
};

export type ConsentItem = ConsentDocument & { agreed: boolean };

export type ConsentSubmission = {
  id: number;
  signerName: string;
  signatureDataUrl: string;
  photoConsent: boolean;
  healthNote: string | null;
  isMinor: boolean;
  guardianName: string | null;
  guardianPhone: string | null;
  guardianRelation: string | null;
  guardianSignatureDataUrl: string | null;
  version: string;
  createdAt: string;
  items: ConsentItem[];
};

export type StudentProfile = {
  id: number;
  name: string;
  birthDate: string | null;
  gender: string | null;
  phone: string;
  email: string;
  region: string | null;
  address: string | null;
  footSizeMm: number | null;
  topSize: string | null;
};
