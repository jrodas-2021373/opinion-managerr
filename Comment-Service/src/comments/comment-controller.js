import {
  createComment,
  findCommentById,
  listCommentsByPost,
  updateCommentById,
  deleteCommentById,
} from '../../helpers/comment-db.js';
import { asyncHandler } from '../../middlewares/server-genericError-handler.js';

export const create = asyncHandler(async (req, res) => {
  const { content, postId } = req.body;
  const authorId = req.userId;

  const comment = await createComment({
    Content: content,
    PostId: postId,
    AuthorId: authorId,
  });

  return res.status(201).json({
    success: true,
    message: 'Comentario creado exitosamente',
    data: comment,
  });
});

export const listByPost = asyncHandler(async (req, res) => {
  const { postId } = req.params;
  const comments = await listCommentsByPost(postId);
  return res.status(200).json({
    success: true,
    message: 'Listado de comentarios obtenido',
    data: comments,
  });
});

export const update = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  const comment = await findCommentById(id);
  if (!comment) {
    return res.status(404).json({
      success: false,
      message: 'Comentario no encontrado',
    });
  }

  if (comment.AuthorId !== req.userId) {
    return res.status(403).json({
      success: false,
      message: 'Solo el autor puede modificar este comentario',
    });
  }

  const updated = await updateCommentById(id, { Content: content });
  return res.status(200).json({
    success: true,
    message: 'Comentario actualizado',
    data: updated,
  });
});

export const remove = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const comment = await findCommentById(id);
  if (!comment) {
    return res.status(404).json({
      success: false,
      message: 'Comentario no encontrado',
    });
  }

  if (comment.AuthorId !== req.userId) {
    return res.status(403).json({
      success: false,
      message: 'Solo el autor puede eliminar este comentario',
    });
  }

  await deleteCommentById(id);
  return res.status(200).json({
    success: true,
    message: 'Comentario eliminado',
  });
});
