import { body } from "express-validator";

export const createCategoryValidator = [
    body('name').isString().withMessage('name must be a string').bail()
        .trim().notEmpty().withMessage('name is required'),
    body('description').isString().withMessage('description must be a string').bail()
        .trim().notEmpty().withMessage('description is required'),
];
