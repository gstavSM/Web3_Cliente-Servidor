const usuarioService = require('../services/usuarioService');

const buscarUsuarios = async (req, res) => {
    try {
        const usuarios = await usuarioService.obterTodosUsuarios();
        res.status(200).json({ data: usuarios });
    } catch(err) {
        res.status(500).json({ err: 'Erro interno ao buscar usuarios'});
    }
};

const buscarUsuarioPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const usuario = await usuarioService.obterUsuarioPorId(id);

        if (!usuario) {
            return res.status(404).json({
                err: 'Usuário não encontrado'
            });
        }

        res.status(200).json(usuario);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            err: 'Erro interno ao buscar usuário'
        });
    }
};

const editarUsuario = async (req, res) => { 
    try { 
        const { id } = req.params; 
        const usuario = await usuarioService.atualizarUsuario(id, req.body); 
        
        if (!usuario) { 
            return res.status(404).json({ 
                err: 'Usuário não encontrado' 
            }); } 
            
            res.status(200).json(usuario); 
        
        } catch (err) { console.error(err); res.status(500).json({ err: 'Erro interno ao atualizar usuário' }); } };

        const excluirUsuario = async (req, res) => { 
            try { 
                const { id } = req.params; 
                const usuario = await usuarioService.deletarUsuario(id); 
                if (!usuario) { 
                    return res.status(404).json({ 
                        err: 'Usuário não encontrado' 
                    }); } 
                    
                    res.status(200).json({ mensagem: 'Usuário excluído com sucesso' }); 
                
            } catch (err) { console.error(err); res.status(500).json({ err: 'Erro interno ao excluir usuário' }); } };

            
module.exports = { buscarUsuarios, buscarUsuarioPorId, editarUsuario, excluirUsuario };