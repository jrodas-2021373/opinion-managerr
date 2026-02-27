import { body, validationResult } from 'express-validator';

/**
 * Middleware para procesar resultados de validación
 */
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Errores de validación',
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
        value: error.value,
      })),
    });
  }
  next();
};

// --- Post validations --------------------------------------------------

/**
 * Validaciones para crear una publicación
 */
export const validateCreatePost = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('El título es obligatorio')
    .isLength({ max: 100 })
    .withMessage('El título no puede tener más de 100 caracteres'),

  body('category')
    .trim()
    .notEmpty()
    .withMessage('La categoría es obligatoria')
    .isLength({ max: 50 })
    .withMessage('La categoría no puede tener más de 50 caracteres'),

  body('content')
    .trim()
    .notEmpty()
    .withMessage('El texto de la publicación es obligatorio')
    .isLength({ max: 5000 })
    .withMessage('El texto no puede tener más de 5000 caracteres'),

  handleValidationErrors,
];

/**
 * Validaciones para actualizar una publicación
 * Todos los campos son opcionales, pero si se incluyen se validan
 */
export const validateUpdatePost = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El título no puede estar vacío')
    .isLength({ max: 100 })
    .withMessage('El título no puede tener más de 100 caracteres'),

  body('category')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('La categoría no puede estar vacía')
    .isLength({ max: 50 })
    .withMessage('La categoría no puede tener más de 50 caracteres'),

  body('content')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El texto no puede estar vacío')
    .isLength({ max: 5000 })
    .withMessage('El texto no puede tener más de 5000 caracteres'),

  handleValidationErrors,
];
