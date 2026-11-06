import * as yup from 'yup';

export const createProductSchema = yup
  .object({
    name: yup.string().trim().required('Product name is required'),
    price: yup
      .string()
      .required('Price is required')
      .matches(/^\d+(\.\d{1,2})?$/, 'Invalid price format')
      .test(
        'positive-price',
        'Price must be greater than zero',
        (value) => value !== undefined && Number(value) > 0,
      ),
  })
  .noUnknown(true)
  .strict();



  export type CreateProductData = yup.InferType<typeof createProductSchema>;

  export const productIdSchema = yup.object({
  id: yup
    .string()
    .required('Product ID is required')
    .matches(/^[1-9]\d*$/, 'Invalid product ID')
    .test(
      'safe-integer',
      'Invalid product ID',
      (value) => Number.isSafeInteger(Number(value)),
    ),
});