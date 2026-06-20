import { z } from 'zod';
import { insertNoticeSchema, insertDepartmentSchema, insertFacultySchema, insertEventSchema, notices, departments, faculty, events } from './schema';

export const api = {
  notices: {
    list: {
      method: 'GET' as const,
      path: '/api/notices',
      responses: {
        200: z.array(z.custom<typeof notices.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/notices',
      input: insertNoticeSchema,
      responses: {
        201: z.custom<typeof notices.$inferSelect>(),
      },
    },
  },
  departments: {
    list: {
      method: 'GET' as const,
      path: '/api/departments',
      responses: {
        200: z.array(z.custom<typeof departments.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/departments/:id',
      responses: {
        200: z.custom<typeof departments.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
  faculty: {
    list: {
      method: 'GET' as const,
      path: '/api/faculty',
      input: z.object({ departmentId: z.string().optional() }).optional(),
      responses: {
        200: z.array(z.custom<typeof faculty.$inferSelect>()),
      },
    },
  },
  events: {
    list: {
      method: 'GET' as const,
      path: '/api/events',
      responses: {
        200: z.array(z.custom<typeof events.$inferSelect>()),
      },
    },
  },
};
