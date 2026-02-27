import { DataTypes } from 'sequelize';
import { sequelize } from '../../configs/db.js';
import { generateCommentId } from '../../helpers/uuid-generator.js';

export const Comment = sequelize.define(
  'Comment',
  {
    Id: {
      type: DataTypes.STRING(16),
      primaryKey: true,
      field: 'id',
      defaultValue: () => generateCommentId(),
    },
    Content: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'content',
      validate: {
        notEmpty: { msg: 'El contenido del comentario es obligatorio.' },
        len: {
          args: [1, 1000],
          msg: 'El comentario no puede tener más de 1000 caracteres.',
        },
      },
    },
    AuthorId: {
      type: DataTypes.STRING(16),
      allowNull: false,
      field: 'author_id',
      validate: {
        notEmpty: { msg: 'El autor es obligatorio.' },
      },
    },
    PostId: {
      type: DataTypes.STRING(16),
      allowNull: false,
      field: 'post_id',
      validate: {
        notEmpty: { msg: 'La publicación es obligatoria.' },
      },
    },
    CreatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
    UpdatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at',
    },
  },
  {
    tableName: 'comments',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);
