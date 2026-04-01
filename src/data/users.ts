import type { User } from '../types'

export const mockUsers: Record<string, User> = {
  teacher_independent: {
    id: 'u1',
    firstName: 'Jana',
    lastName: 'Kováčová',
    email: 'jana.kovacova@gmail.com',
    avatarUrl: '',
    role: 'teacher_independent',
    schoolId: null,
    registeredProgramYears: ['py1'],
    badges: [
      { badgeId: 'b1', earnedAt: '2025-11-15', awardedBy: 'auto' },
    ],
    createdAt: '2025-09-01',
  },
  teacher_school: {
    id: 'u2',
    firstName: 'Mária',
    lastName: 'Horváthová',
    email: 'maria.horvathova@zsbrezno.sk',
    avatarUrl: '',
    role: 'teacher_school',
    schoolId: 's1',
    registeredProgramYears: ['py1'],
    badges: [
      { badgeId: 'b1', earnedAt: '2025-10-20', awardedBy: 'auto' },
      { badgeId: 'b2', earnedAt: '2025-11-05', awardedBy: 'auto' },
      { badgeId: 'b3', earnedAt: '2025-12-01', awardedBy: 'manual' },
      { badgeId: 'b5', earnedAt: '2026-01-15', awardedBy: 'auto' },
    ],
    createdAt: '2025-09-01',
  },
  coordinator: {
    id: 'u3',
    firstName: 'Peter',
    lastName: 'Novák',
    email: 'peter.novak@zsbrezno.sk',
    avatarUrl: '',
    role: 'coordinator',
    schoolId: 's1',
    registeredProgramYears: ['py1'],
    badges: [
      { badgeId: 'b1', earnedAt: '2025-10-10', awardedBy: 'auto' },
      { badgeId: 'b2', earnedAt: '2025-11-01', awardedBy: 'auto' },
      { badgeId: 'b3', earnedAt: '2025-11-20', awardedBy: 'manual' },
      { badgeId: 'b4', earnedAt: '2025-12-10', awardedBy: 'auto' },
      { badgeId: 'b5', earnedAt: '2026-01-10', awardedBy: 'auto' },
      { badgeId: 'b6', earnedAt: '2026-02-01', awardedBy: 'auto' },
    ],
    createdAt: '2025-08-15',
  },
}
