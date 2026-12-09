// ============================================================================
// CONFIGURAÇÃO CENTRAL E SESSÃO - SISTEMA CFS
// ============================================================================

// COLE AQUI A URL GERADA NA IMPLANTAÇÃO DO SEU GOOGLE APPS SCRIPT:
const URL_DRIVE = "COLE_SUA_URL_DO_GOOGLE_APPS_SCRIPT_AQUI";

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
