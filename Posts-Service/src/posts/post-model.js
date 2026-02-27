import { DataTypes } from 'sequelize';
import { sequelize } from '../../configs/db.js';
import { generatePostId } from '../../helpers/uuid-generator.js';

export const Post = sequelize.define(
  'Post',
  {
    Id: {
      type: DataTypes.STRING(16),
      primaryKey: true,
      field: 'id',
      defaultValue: () => generatePostId(),
    },
    Title: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'title',
      validate: {
        notEmpty: { msg: 'El título es obligatorio.' },
        len: {
          args: [1, 100],
          msg: 'El título no puede tener más de 100 caracteres.',
        },
      },
    },
    Category: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'category',
      validate: {
        notEmpty: { msg: 'La categoría es obligatoria.' },
        len: {
          args: [1, 50],
          msg: 'La categoría no puede tener más de 50 caracteres.',
        },
      },
    },
    Content: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'content',
      validate: {
        notEmpty: { msg: 'El contenido es obligatorio.' },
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
    PublishedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'published_at',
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
    tableName: 'posts',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);
