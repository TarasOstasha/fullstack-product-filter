import type { Request, Response, NextFunction } from 'express';
import { ValidationError } from 'yup';
import { paginationSchema } from '../validators/index.js';

export const paginate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { page, limit, sortBy, order, minPrice, maxPrice, search } = await paginationSchema.validate(req.query);

    res.locals.pagination = {
      page,
      limit,
      offset: (page - 1) * limit,
      sortBy,
      order,
      minPrice,
      maxPrice, 
      search
    };

    next();
  } catch (error) {
    if (error instanceof ValidationError) {
      res.status(400).json({
        message: 'Invalid pagination parameters',
        errors: error.errors,
      });
      return;
    }

    next(error);
  }
};