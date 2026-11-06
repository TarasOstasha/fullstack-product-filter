import type { Request, Response, NextFunction } from 'express';
import type { AnyObjectSchema } from 'yup';
import { ValidationError } from 'yup';

export const validateRequest = (
  schema: AnyObjectSchema,
  source: 'body' | 'params' = 'body',
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const validated = await schema.validate(req[source], {
        abortEarly: false,
      });

      if (source === 'body') {
        req.body = validated;
      }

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