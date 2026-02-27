import { Router } from 'express';
import * as controller from './post-controller.js';
import { validateJWT } from '../../middlewares/validate-JWT.js';
import { validateCreatePost, validateUpdatePost } from '../../middlewares/validation.js';

const router = Router();

// Crear publicación (requiere autenticación)
router.post('/', validateJWT, validateCreatePost, controller.create);

// Listar todas las publicaciones (público)
router.get('/', controller.list);

// Obtener publicación por id (público)
router.get('/:id', controller.getById);

// Editar publicación (solo autor)
router.put('/:id', validateJWT, validateUpdatePost, controller.update);

// Eliminar publicación (solo autor)
router.delete('/:id', validateJWT, controller.remove);

export default router;
