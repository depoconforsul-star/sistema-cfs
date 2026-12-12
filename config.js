// ============================================================================
// CONFIGURAÇÃO CENTRAL E SESSÃO SEGURA - SISTEMA CFS
// ============================================================================

const URL_DRIVE = "https://script.google.com/macros/s/AKfycbzBayz23Xe_JHWqAa-8WrXISGd-Ugcvzks4-GR79CDGzFrNWOrY309tLzCTP3qmh_5R/exec";

const SessaoCFS = {
    salvar: (usuario) => {
        sessionStorage.setItem("cfs_usuario_ativo", JSON.stringify(usuario));
    },
    obter: () => {
        const dados = sessionStorage.getItem("cfs_usuario_ativo");
        return dados ? JSON.parse(dados) : null;
    },
    authQuery: () => {
        const u = SessaoCFS.obter();
        if (!u) return "";
        return `&authEmail=${encodeURIComponent(u.email)}&authSenha=${encodeURIComponent(u.senha || "")}`;
    },
    authBody: () => {
        const u = SessaoCFS.obter();
        return u ? { authEmail: u.email, authSenha: u.senha || "" } : {};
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
