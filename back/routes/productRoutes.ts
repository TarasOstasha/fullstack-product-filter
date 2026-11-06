import { Router } from 'express';
import { getProducts, createProduct, getProductById } from '../controllers/productController.js';
import { createProductSchema } from '../validators/index.js';
import { validateRequest } from '../middleware/index.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post(
        '/', 
        validateRequest(createProductSchema),
        createProduct);

export default router;