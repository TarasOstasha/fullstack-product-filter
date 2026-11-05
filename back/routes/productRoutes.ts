import { Router } from 'express';
import { getProducts, createProduct } from '../controllers/productController.js';
import { createProductSchema } from '../validators/index.js';
import { validateRequest } from '../middleware/index.js';

const router = Router();

router.get('/', getProducts);
router.post(
        '/', 
        validateRequest(createProductSchema),
        createProduct);

export default router;