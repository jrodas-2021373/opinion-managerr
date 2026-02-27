import { randomBytes } from 'crypto';

// Same short UUID logic but prefix for posts
const alphabet = '123456789ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz';

export const generateShortUUID = () => {
  const bytes = randomBytes(12);
  let result = '';

  for (let i = 0; i < 12; i++) {
    result += alphabet[bytes[i] % alphabet.length];
  }

  return result;
};

export const generatePostId = () => {
  return `pst_${generateShortUUID()}`;
};

export const isValidPostId = (id) => {
  if (!id || typeof id !== 'string') return false;

  const pattern = /^pst_[123456789ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz]{12}$/;
  return pattern.test(id);
};
