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

    if (!decodedToken) {
      return res.status(401).send({
        message: 'Não Autorizado',
      });
    }

    if (decodedToken.exp < (Date.now() / 1000)) {
      return res.status(401).send({
        message: 'Token expirado, faça login!',
      });
    }
    const usuario = await Usuario.findOne({
      where: {
        id: decodedToken.userId,
      },
    });
    if (!usuario) {
      return res.status(403).send({
        message: 'Conta incorreta',
      });
    }

    return next();
  } catch (error) {
    return res.status(401).send({
      message: 'Access denied!',
    });
  }
};
