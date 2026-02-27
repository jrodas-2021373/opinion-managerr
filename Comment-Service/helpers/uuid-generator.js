import { v4 as uuidv4 } from 'uuid';

// ejemplos de generadores similares a los de otros servicios
export const generateCommentId = () => uuidv4().replace(/-/g, '').slice(0, 16);
