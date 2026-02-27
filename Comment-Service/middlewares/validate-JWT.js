import { verifyJWT } from '../helpers/generate-jwt.js';

/**
 * Middleware para validar JWT
 * decodifica token y adjunta userId
 */
export const validateJWT = async (req, res, next) => {
  try {
    let token =
      req.header('x-token') ||
      req.header('authorization') ||
      req.body.token ||
      req.query.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No hay token en la petición',
      });
    }

    token = token.replace(/^Bearer\s+/, '');

    const decoded = await verifyJWT(token);

    // decoded.sub se asumirá como el ID del usuario
    req.userId = decoded.sub;
    next();
  } catch (error) {
    console.error('Error validating JWT:', error);

    let message = 'Error al verificar el token';

    if (error.name === 'TokenExpiredError') {
      message = 'Token expirado';
    } else if (error.name === 'JsonWebTokenError') {
      message = 'Token inválido';
    }

    return res.status(401).json({
      success: false,
      message,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
};