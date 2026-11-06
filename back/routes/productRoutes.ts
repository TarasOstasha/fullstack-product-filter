import { Router } from 'express';
import { getProducts, createProduct, getProductById, deleteProductById, updateProductById } from '../controllers/productController.js';
import { createProductSchema, paginationSchema } from '../validators/index.js';
import { validateRequest } from '../middleware/index.js';
import { productIdSchema } from '../validators/productSchema.js';
import { paginate } from '../middleware/paginate.js';

const router = Router();

router.get('/', paginate, getProducts);

router.get(
  '/:id',
  validateRequest(productIdSchema, 'params'),
  getProductById,
);
router.post(
        '/', 
        validateRequest(createProductSchema),
        createProduct);

router.delete(
  '/:id',
  validateRequest(productIdSchema, 'params'),  
  deleteProductById
)

router.put(
  '/:id',
  validateRequest(productIdSchema, 'params'),
  validateRequest(createProductSchema),
  updateProductById
);

export default router;