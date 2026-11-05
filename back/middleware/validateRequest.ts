import type { Request, Response, NextFunction } from 'express';
import type { AnyObjectSchema } from 'yup';
import { ValidationError } from 'yup';

export const validateRequest = (schema: AnyObjectSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = await schema.validate(req.body, {
        abortEarly: false,
      });

      next();
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({
          message: 'Validation failed',
          errors: error.errors,
        });
        return;
      }

      next(error);
    }
  };
};