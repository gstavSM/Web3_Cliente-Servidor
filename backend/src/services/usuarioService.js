const Usuario = require('../models/Usuario');

const obterTodosUsuarios = async () => {
    return await Usuario.findAll();
};

const obterUsuarioPorId = async (id) => {
    return await Usuario.findByPk(id);
};

const atualizarUsuario = async (id, dados) => {
    const usuario = await Usuario.findByPk(id);

    if(!usuario) {
        return null;
    }

    await usuario.update(dados);

    return usuario;
};

const deletarUsuario = async (id) => {
    const usuario = await Usuario.findByPk(id);

    if(!usuario) {
        return null;
    }

    await usuario.destroy();

    return usuario;
};


module.exports = { obterTodosUsuarios, obterUsuarioPorId, atualizarUsuario, deletarUsuario };