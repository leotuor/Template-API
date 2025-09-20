import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Usuario from '../models/UsuarioModel';

const get = async (req, res) => {
  try {
    const id = req.params.id ? req.params.id.toString().replace(/\D/g, '') : null;

    if (!id) {
      const response = await Usuario.findAll({
        order: [['id', 'asc']],
      });
      return res.status(200).send({
        type: 'success',
        message: 'Registros carregados com sucesso',
        data: response,
      });
    }

    const response = await Usuario.findOne({ where: { id } });

    if (!response) {
      return res.status(404).send({
        type: 'error',
        message: `Nenhum registro com id ${id}`,
        data: [],
      });
    }

    return res.status(200).send({
      type: 'success',
      message: 'Registro carregado com sucesso',
      data: response,
    });
  } catch (error) {
    return res.status(500).send({
      type: 'error',
      message: 'Ops! Ocorreu um erro',
      error: error.message,
    });
  }
};

const create = async (dados, res) => {
  const {
    nome,
    email,
    passwordHash,
    telefone,
  } = dados;

  const response = await Usuario.create({
    nome,
    email,
    passwordHash,
    telefone,
  });

  return res.status(201).send({
    type: 'success',
    message: 'Cadastro realizado com sucesso',
    data: response,
  });
};

const update = async (id, dados, res) => {
  const response = await Usuario.findOne({ where: { id } });

  if (!response) {
    return res.status(404).send({
      type: 'error',
      message: `Nenhum registro com id ${id} para atualizar`,
      data: [],
    });
  }

  Object.assign(response, dados);

  await response.save();
  return res.status(200).send({
    type: 'success',
    message: `Registro id ${id} atualizado com sucesso`,
    data: response,
  });
};

const persist = async (req, res) => {
  try {
    const id = req.params.id ? req.params.id.toString().replace(/\D/g, '') : null;

    if (!id) {
      return await create(req.body, res);
    }

    return await update(id, req.body, res);
  } catch (error) {
    return res.status(500).send({
      type: 'error',
      message: 'Ops! Ocorreu um erro',
      error: error.message,
    });
  }
};

const destroy = async (req, res) => {
  try {
    const id = req.body.id ? req.body.id.toString().replace(/\D/g, '') : null;
    if (!id) {
      return res.status(400).send({
        type: 'error',
        message: 'Informe um id para deletar o registro',
        data: [],
      });
    }

    const response = await Usuario.findOne({ where: { id } });

    if (!response) {
      return res.status(404).send({
        type: 'error',
        message: `Nenhum registro com id ${id} para deletar`,
        data: [],
      });
    }

    await response.destroy();
    return res.status(200).send({
      type: 'success',
      message: `Registro id ${id} deletado com sucesso`,
      data: [],
    });
  } catch (error) {
    return res.status(500).send({
      type: 'error',
      message: 'Ops! Ocorreu um erro',
      error: error.message,
    });
  }
};

const register = async (req, res) => {
  try {
    const {
      nome, email, password, telefone,
    } = req.body;
    const response = await Usuario.findOne({
      where: {
        email,
      },
    });
    if (response) {
      return res.status(409).send({
        message: 'Username já foi utilizado!',
      });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const resposta = await Usuario.create({
      nome, email, passwordHash, telefone,
    });
    return res.status(201).send({
      message: 'registro criado com sucesso',
      data: resposta,
    });
  } catch (error) {
    return res.status(500).send({
      message: 'Ops!',
      error: error.message,
    });
  }
};

const loginAction = async (req, res) => {
  try {
    const { login, password } = req.body;
    const user = await Usuario.findOne({
      where: {
        email: login,
      },
    });
    if (!user) {
      return res.status(401).send({
        message: 'Usuario ou senha invalidos!',
      });
    }
    const { passwordHash } = user.dataValues;
    const resposta = await bcrypt.compare(password, passwordHash);
    if (resposta) {
      const token = jwt.sign(
        {
          userId: user.dataValues.id,
          userName: user.dataValues.nome,
        },
        process.env.SECRET_KEY,
        {
          expiresIn: '1h',
        },
      );
      return res.status(200).send({
        token,
      });
    }
    return res.status(401).send({
      message: 'Usuario ou senha invalidos!',
    });
  } catch (error) {
    return res.status(500).send({
      message: 'Ops!',
      response: error.message,
    });
  }
};

export default {
  get,
  persist,
  destroy,
  register,
  loginAction,
  update,
};
