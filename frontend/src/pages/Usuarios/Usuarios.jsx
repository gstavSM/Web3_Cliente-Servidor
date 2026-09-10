import { useState, useEffect } from 'react';
import { getUsuarios, getUsuario, updateUsuario, deleteUsuario } from '../../services/usuarioService';

function Usuarios() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [idBusca, setIdBusca] = useState('');

    // Estados do modal
    const [modalAberto, setModalAberto] = useState(false);
    const [usuarioEditando, setUsuarioEditando] = useState(null);
    const [nomeEdit, setNomeEdit] = useState('');
    const [emailEdit, setEmailEdit] = useState('');

    // Buscar todos os usuários
    useEffect(() => {
        const fetchUsuarios = async () => {
            try {
                const dados = await getUsuarios();

                console.log('RESPOSTA DA API:', dados);

                setUsers(dados.data || []);
            } catch (err) {
                console.error(err);
                setError(
                    err.response?.data?.err ||
                    err.message ||
                    'Erro ao buscar usuários'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUsuarios();
    }, []);

    // Buscar usuário por ID
    const handleBuscarPorId = async () => {
        if (!idBusca) {
            setError('Digite um ID para buscar');
            return;
        }

        try {
            const usuario = await getUsuario(idBusca);

            setUsers([usuario]);
            setError(null);
        } catch (err) {
            console.error(err);

            setUsers([]);

            setError(
                err.response?.data?.err ||
                err.message ||
                'Erro ao buscar usuário'
            );
        }
    };

    // Abrir modal de edição
    const handleEdit = (user) => {
        setUsuarioEditando(user);
        setNomeEdit(user.nome);
        setEmailEdit(user.email);
        setModalAberto(true);
    };

    // Salvar alterações
    const handleSalvarEdicao = async () => {
        if (!nomeEdit.trim() || !emailEdit.trim()) {
            setError('Preencha o nome e o email.');
            return;
        }

        try {
            const updatedUser = await updateUsuario(
                usuarioEditando.id,
                {
                    nome: nomeEdit,
                    email: emailEdit
                }
            );

            setUsers(
                users.map(u =>
                    u.id === usuarioEditando.id
                        ? updatedUser
                        : u
                )
            );

            // Fechar modal
            setModalAberto(false);
            setUsuarioEditando(null);

            // Limpar erro
            setError(null);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.err ||
                err.message ||
                'Erro ao atualizar usuário'
            );
        }
    };

    // Excluir usuário
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Tem certeza que deseja excluir este usuário?'
        );

        if (!confirmDelete) return;

        try {
            await deleteUsuario(id);

            setUsers(
                users.filter((user) => user.id !== id)
            );

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.err ||
                err.message ||
                'Erro ao deletar usuário'
            );
        }
    };

    return (
        <div className="page-container">

            <h1>Lista de Usuários</h1>

            {/* Busca por ID */}
            <div
                style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '20px'
                }}
            >
                <input
                    type="number"
                    placeholder="Digite o ID"
                    value={idBusca}
                    onChange={(e) => setIdBusca(e.target.value)}
                />

                <button onClick={handleBuscarPorId}>
                    Buscar
                </button>

                <button
                    onClick={async () => {
                        try {
                            const dados = await getUsuarios();

                            setUsers(dados.data || []);
                            setIdBusca('');
                            setError(null);

                        } catch (err) {
                            console.error(err);

                            setError(
                                err.response?.data?.err ||
                                err.message ||
                                'Erro ao buscar usuários'
                            );
                        }
                    }}
                >
                    Mostrar todos
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div style={styles.message}>
                    Carregando usuários...
                </div>
            )}

            {/* Erro */}
            {error && (
                <div style={styles.message}>
                    Ops! {error}
                </div>
            )}

            {/* Nenhum usuário */}
            {!loading && !error && users.length === 0 && (
                <div style={styles.message}>
                    Nenhum usuário encontrado no momento.
                </div>
            )}

            {/* Lista de usuários */}
            {!loading && !error && users.length > 0 && (
                <ul style={styles.userList}>

                    {users.map(user => (

                        <li
                            key={user.id}
                            style={styles.userCard}
                        >

                            <div style={styles.userInfo}>

                                <span style={styles.userName}>
                                    {user.nome}
                                </span>

                                <span style={styles.userEmail}>
                                    {user.email}
                                </span>

                            </div>

                            <div style={styles.statusBadge}>
                                ID #{user.id}
                            </div>

                            <div style={styles.userActions}>

                                <button
                                    style={styles.editButton}
                                    onClick={() => handleEdit(user)}
                                >
                                    Editar
                                </button>

                                <button
                                    style={styles.deleteButton}
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Excluir
                                </button>

                            </div>

                        </li>

                    ))}

                </ul>
            )}

            {/* MODAL DE EDIÇÃO */}
            {modalAberto && usuarioEditando && (

                <div
                    style={styles.modalOverlay}
                    onClick={() => setModalAberto(false)}
                >

                    <div
                        style={styles.modal}
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Cabeçalho do modal */}
                        <div style={styles.modalHeader}>

                            <div>

                                <h2 style={styles.modalTitle}>
                                    Editar usuário
                                </h2>

                                <p style={styles.modalSubtitle}>
                                    Atualize os dados do usuário
                                </p>

                            </div>

                            <button
                                style={styles.closeButton}
                                onClick={() => setModalAberto(false)}
                            >
                                ×
                            </button>

                        </div>

                        {/* Nome */}
                        <div style={styles.formGroup}>

                            <label style={styles.label}>
                                Nome
                            </label>

                            <input
                                style={styles.input}
                                type="text"
                                value={nomeEdit}
                                onChange={(e) =>
                                    setNomeEdit(e.target.value)
                                }
                                placeholder="Digite o nome"
                            />

                        </div>

                        {/* Email */}
                        <div style={styles.formGroup}>

                            <label style={styles.label}>
                                E-mail
                            </label>

                            <input
                                style={styles.input}
                                type="email"
                                value={emailEdit}
                                onChange={(e) =>
                                    setEmailEdit(e.target.value)
                                }
                                placeholder="Digite o e-mail"
                            />

                        </div>

                        {/* Botões */}
                        <div style={styles.modalFooter}>

                            <button
                                style={styles.cancelButton}
                                onClick={() => setModalAberto(false)}
                            >
                                Cancelar
                            </button>

                            <button
                                style={styles.saveButton}
                                onClick={handleSalvarEdicao}
                            >
                                Salvar alterações
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

const styles = {

    userList: {
        listStyleType: 'none',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '100%',
    },

    userCard: {
        background: 'var(--card-bg)',
        border: '1px solid var(--border-color)',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.3s ease',
    },

    userInfo: {
        display: 'flex',
        flexDirection: 'column',
    },

    userName: {
        fontSize: '1.2rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        marginBottom: '4px',
    },

    userEmail: {
        fontSize: '0.9rem',
        color: 'var(--text-secondary)',
    },

    statusBadge: {
        background: 'var(--badge-bg)',
        color: 'var(--primary-color)',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: '600',
    },

    message: {
        textAlign: 'center',
        color: 'var(--text-secondary)',
        margin: '2rem 0',
        fontSize: '1.2rem',
    },

    userActions: {
        display: 'flex',
        gap: '8px'
    },

    editButton: {
        padding: '8px 14px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    },

    deleteButton: {
        padding: '8px 14px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    },

    /* ========================= */
    /* ESTILOS DO MODAL */
    /* ========================= */

    modalOverlay: {
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.65)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        zIndex: 1000,
        backdropFilter: 'blur(4px)',
    },

    modal: {
        width: '100%',
        maxWidth: '480px',
        background: 'var(--card-bg, #ffffff)',
        border: '1px solid var(--border-color)',
        borderRadius: '18px',
        padding: '24px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.25)',
    },

    modalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '24px',
    },

    modalTitle: {
        margin: 0,
        color: 'var(--text-primary)',
        fontSize: '1.5rem',
    },

    modalSubtitle: {
        margin: '6px 0 0',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
    },

    closeButton: {
        border: 'none',
        background: 'transparent',
        fontSize: '1.8rem',
        cursor: 'pointer',
        color: 'var(--text-secondary)',
        lineHeight: 1,
    },

    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '7px',
        marginBottom: '18px',
    },

    label: {
        fontWeight: '600',
        color: 'var(--text-primary)',
        fontSize: '0.9rem',
    },

    input: {
        width: '100%',
        boxSizing: 'border-box',
        padding: '11px 13px',
        border: '1px solid var(--border-color)',
        borderRadius: '10px',
        outline: 'none',
        background: 'var(--card-bg)',
        color: 'var(--text-primary)',
        fontSize: '1rem',
    },

    modalFooter: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '10px',
        marginTop: '8px',
    },

    cancelButton: {
        padding: '10px 16px',
        border: '1px solid var(--border-color)',
        borderRadius: '10px',
        background: 'transparent',
        color: 'var(--text-primary)',
        cursor: 'pointer',
        fontWeight: '600',
    },

    saveButton: {
        padding: '10px 16px',
        border: 'none',
        borderRadius: '10px',
        background: 'var(--primary-color)',
        color: '#fff',
        cursor: 'pointer',
        fontWeight: '600',
    },
};

export default Usuarios;