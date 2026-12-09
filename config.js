// ============================================================================
// CONFIGURAÇÃO CENTRAL E SESSÃO - SISTEMA CFS
// ============================================================================

// COLE AQUI A URL GERADA NA IMPLANTAÇÃO DO SEU GOOGLE APPS SCRIPT:
const URL_DRIVE = "https://script.google.com/macros/s/AKfycbzBayz23Xe_JHWqAa-8WrXISGd-Ugcvzks4-GR79CDGzFrNWOrY309tLzCTP3qmh_5R/exec";

// Gerenciamento de Sessão do Usuário Logado (sessionStorage mantém ativo na aba/app)
const SessaoCFS = {
    salvar: (usuario) => {
        sessionStorage.setItem("cfs_usuario_ativo", JSON.stringify(usuario));
    },
    obter: () => {
        const dados = sessionStorage.getItem("cfs_usuario_ativo");
        return dados ? JSON.parse(dados) : null;
    },
    encerrar: () => {
        sessionStorage.removeItem("cfs_usuario_ativo");
        window.location.href = "index.html";
    },
    exigirLogin: () => {
        const user = SessaoCFS.obter();
        if (!user) {
            window.location.href = "index.html";
            return null;
        }
        return user;
    }
};
