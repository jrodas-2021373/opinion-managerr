import '../src/comments/comment-model.js';
import { Comment } from '../src/comments/comment-model.js';

export const createComment = async (data) => {
  try {
    const comment = await Comment.create(data);
    return comment;
  } catch (error) {
    console.error('Error creating comment:', error);
    throw new Error('Error al crear el comentario');
  }
};

export const findCommentById = async (id) => {
  try {
    return await Comment.findByPk(id);
  } catch (error) {
    console.error('Error finding comment by ID:', error);
    throw new Error('Error al buscar comentario');
  }
};

export const listCommentsByPost = async (postId) => {
  try {
    return await Comment.findAll({
      where: { PostId: postId },
      order: [['created_at', 'DESC']],
    });
  } catch (error) {
    console.error('Error listing comments:', error);
    throw new Error('Error al listar comentarios');
  }
};

export const updateCommentById = async (id, updates) => {
  try {
    const comment = await Comment.findByPk(id);
    if (!comment) return null;
    await comment.update(updates);
    return comment;
  } catch (error) {
    console.error('Error updating comment:', error);
    throw new Error('Error al actualizar comentario');
  }
};

export const deleteCommentById = async (id) => {
  try {
    const comment = await Comment.findByPk(id);
    if (!comment) return false;
    await comment.destroy();
    return true;
  } catch (error) {
    console.error('Error deleting comment:', error);
    throw new Error('Error al eliminar comentario');
  }
};