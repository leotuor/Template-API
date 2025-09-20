import jwt from 'jsonwebtoken';
import Usuario from '../models/TemplateFkModel';

export default async (req, res, next) => {
  try {
    const token = req.headers.authorization || null;
    if (!token || token === 'Bearer') {
      return res.status(401).send({
        message: 'Access denied!',
      });
    }
    const tokenLimpo = token.split(' ')[1];

    const decodedToken = jwt.decode(tokenLimpo);

    const usuario = await Usuario.findOne({
      where: {
        id: decodedToken.userId,
      },
    });
    if (usuario.cargo !== 'admin') {
      return res.status(403).send({
        message: 'Acesso negado, Permissão não encontrada',
      });
    }
    return next();
  } catch (error) {
    return res.status(401).send({
      message: error.message,
    });
  }
};
