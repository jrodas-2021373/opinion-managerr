import { Router } from 'express';
import * as controller from './comment-controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import {
  validateCreateComment,
  validateUpdateComment,
  validatePostIdParam,
  validateCommentIdParam,
} from '../../middlewares/validation.js';

const router = Router();

// Crear comentario (requiere autenticación)
router.post('/', validateJWT, validateCreateComment, controller.create);

// Listar comentarios por publicación (público)
router.get('/post/:postId', validatePostIdParam, controller.listByPost);

// Editar comentario (solo autor)
router.put('/:id', validateJWT, validateCommentIdParam, validateUpdateComment, controller.update);

// Eliminar comentario (solo autor)
router.delete('/:id', validateJWT, validateCommentIdParam, controller.remove);

export default router;