import '../src/posts/post-model.js';
import { Post } from '../src/posts/post-model.js';

export const createPost = async (data) => {
  try {
    const post = await Post.create(data);
    return post;
  } catch (error) {
    console.error('Error creating post:', error);
    throw new Error('Error al crear la publicación');
  }
};

export const findPostById = async (id) => {
  try {
    return await Post.findByPk(id);
  } catch (error) {
    console.error('Error buscando publicación por ID:', error);
    throw new Error('Error al buscar publicación');
  }
};

export const listPosts = async () => {
  try {
    return await Post.findAll({ order: [['created_at', 'DESC']] });
  } catch (error) {
    console.error('Error listando publicaciones:', error);
    throw new Error('Error al listar publicaciones');
  }
};

export const updatePostById = async (id, updates) => {
  try {
    const post = await Post.findByPk(id);
    if (!post) return null;
    await post.update(updates);
    return post;
  } catch (error) {
    console.error('Error actualizando publicación:', error);
    throw new Error('Error al actualizar publicación');
  }
};

export const deletePostById = async (id) => {
  try {
    const post = await Post.findByPk(id);
    if (!post) return false;
    await post.destroy();
    return true;
  } catch (error) {
    console.error('Error eliminando publicación:', error);
    throw new Error('Error al eliminar publicación');
  }
};