import {
  createPost,
  findPostById,
  listPosts,
  updatePostById,
  deletePostById,
} from '../../helpers/post-db.js';
import { asyncHandler } from '../../middlewares/server-genericError-handler.js';

export const create = asyncHandler(async (req, res) => {
  const { title, category, content } = req.body;
  const authorId = req.userId; // proviene del middleware JWT

  const post = await createPost({
    Title: title,
    Category: category,
    Content: content,
    AuthorId: authorId,
  });

  return res.status(201).json({
    success: true,
    message: 'Publicación creada exitosamente',
    data: post,
  });
});

export const list = asyncHandler(async (req, res) => {
  const posts = await listPosts();
  return res.status(200).json({
    success: true,
    message: 'Listado de publicaciones obtenido',
    data: posts,
  });
});

export const getById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const post = await findPostById(id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Publicación no encontrada',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Publicación obtenida',
    data: post,
  });
});

export const update = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = {};
  ['title', 'category', 'content'].forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field.charAt(0).toUpperCase() + field.slice(1)] =
        req.body[field];
    }
  });

  const post = await findPostById(id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Publicación no encontrada',
    });
  }

  if (post.AuthorId !== req.userId) {
    return res.status(403).json({
      success: false,
      message: 'Solo el autor puede modificar esta publicación',
    });
  }

  const updated = await updatePostById(id, updates);
  return res.status(200).json({
    success: true,
    message: 'Publicación actualizada',
    data: updated,
  });
});

export const remove = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const post = await findPostById(id);
  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Publicación no encontrada',
    });
  }

  if (post.AuthorId !== req.userId) {
    return res.status(403).json({
      success: false,
      message: 'Solo el autor puede eliminar esta publicación',
    });
  }

  await deletePostById(id);
  return res.status(200).json({
    success: true,
    message: 'Publicación eliminada',
  });
});