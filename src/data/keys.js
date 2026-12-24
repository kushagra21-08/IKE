// Key tracking conforming strictly to public.key_holder and public.key_history:
// public.key_holder: id (integer), held_by (uuid -> users.id), updated_at (timestamp)
// public.key_history: id (uuid), action (text), performed_by (uuid -> users.id), created_at (timestamp)

export const INITIAL_KEY_HOLDER = [
  {
    id: 1,
    code: 'KEY-01',
    held_by: null, // Available
    updated_at: '2026-10-26T08:15:00Z',
  },
  {
    id: 2,
    code: 'KEY-02',
    held_by: '00000000-0000-4000-8000-000000000003', // Rohan Mehta
    updated_at: '2026-10-26T09:30:00Z',
  },
  {
    id: 3,
    code: 'KEY-03',
    held_by: null, // Available
    updated_at: '2026-10-25T18:45:00Z',
  },
  {
    id: 4,
    code: 'KEY-04',
    held_by: '00000000-0000-4000-8000-000000000001', // All-Access Admin
    updated_at: '2026-10-26T10:00:00Z',
  },
  {
    id: 5,
    code: 'KEY-05',
    held_by: null, // Available
    updated_at: '2026-10-24T14:20:00Z',
  },
  {
    id: 6,
    code: 'KEY-06',
    held_by: '00000000-0000-4000-8000-000000000004', // Devansh Kulkarni
    updated_at: '2026-10-26T11:15:00Z',
  },
];

export const INITIAL_KEY_HISTORY = [
  {
    id: 'f0000000-0000-4000-8000-000000000001',
    action: 'claimed',
    performed_by: '00000000-0000-4000-8000-000000000003', // Rohan Mehta
    created_at: '2026-10-26T09:30:00Z',
  },
  {
    id: 'f0000000-0000-4000-8000-000000000002',
    action: 'returned',
    performed_by: '00000000-0000-4000-8000-000000000001', // All-Access Admin
    created_at: '2026-10-26T08:15:00Z',
  },
  {
    id: 'f0000000-0000-4000-8000-000000000003',
    action: 'claimed',
    performed_by: '00000000-0000-4000-8000-000000000001', // All-Access Admin
    created_at: '2026-10-26T10:00:00Z',
  },
  {
    id: 'f0000000-0000-4000-8000-000000000004',
    action: 'claimed',
    performed_by: '00000000-0000-4000-8000-000000000004', // Devansh Kulkarni
    created_at: '2026-10-26T11:15:00Z',
  },
];

export const INITIAL_KEYS = INITIAL_KEY_HOLDER;
