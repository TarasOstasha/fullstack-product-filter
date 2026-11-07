import * as yup from 'yup';

export const paginationSchema = yup.object({
  page: yup.number().integer().min(1).default(1).required(),

  limit: yup.number().integer().min(1).max(100).default(10).required(),

  sortBy: yup
    .string()
    .oneOf(['price', 'name', 'createdAt'])
    .default('createdAt'),

  order: yup.string().oneOf(['asc', 'desc']).default('desc'),
});
