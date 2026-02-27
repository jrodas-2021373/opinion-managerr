import { body, validationResult, param } from 'express-validator';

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

// --- Comment validations --------------------------------------------------

/**
 * Validaciones para crear un comentario
 */
export const validateCreateComment = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('El contenido del comentario es obligatorio')
    .isLength({ max: 1000 })
    .withMessage('El comentario no puede tener más de 1000 caracteres'),
  body('postId')
    .trim()
    .notEmpty()
    .withMessage('El ID de la publicación es obligatorio'),
  handleValidationErrors,
];

/**
 * Validaciones para actualizar un comentario
 */
export const validateUpdateComment = [
  body('content')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El contenido no puede estar vacío')
    .isLength({ max: 1000 })
    .withMessage('El comentario no puede tener más de 1000 caracteres'),
  handleValidationErrors,
];

// --- Param validations --------------------------------------------------


export const validatePostIdParam = [
  param('postId')
    .trim()
    .notEmpty()
    .withMessage('El ID de la publicación es obligatorio'),
  handleValidationErrors,
];

export const validateCommentIdParam = [
  param('id')
    .trim()
    .notEmpty()
    .withMessage('El ID del comentario es obligatorio'),
  handleValidationErrors,
];