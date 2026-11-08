import * as yup from 'yup';

export const paginationSchema = yup.object({
  page: yup.number().integer().min(1).default(1).required(),

  limit: yup.number().integer().min(1).max(100).default(10).required(),

  sortBy: yup
    .string()
    .oneOf(['price', 'name', 'createdAt'])
    .default('createdAt'),

  order: yup.string().oneOf(['asc', 'desc']).default('desc'),

  minPrice: yup.number().min(0).optional(),

  maxPrice: yup.number().min(0).optional(),

  search: yup
  .string()
  .trim()
  .max(100)
  .optional(),
  

}) .test(
    'price-range',
    'minPrice cannot be greater than maxPrice',
    (values) => {
      if (values.minPrice === undefined || values.maxPrice === undefined) {
        return true;
      }

      return values.minPrice <= values.maxPrice;
    },
  );
