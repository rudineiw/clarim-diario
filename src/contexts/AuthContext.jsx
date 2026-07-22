// AuthContext.jsx
import { createContext, useContext, useState } from "react";

// 1. Criamos a "caixa" do contexto (iniciada vazia como null).
// Ela vai guardar os dados do usuário e as funções de login/logout.
const AuthContext = createContext(null);

// 2. Componente Provedor (Provider)
// Ele abraça a sua aplicação (ou parte dela) para disponibilizar o contexto para os componentes filhos.
export function AuthProvider({ children }) {
    
    // Estado para guardar as informações do usuário.
    // Usamos uma função de inicialização tardia (lazy initialization) para ler do localStorage
    // apenas uma vez quando o componente for montado, mantendo a sessão salva após o F5.
    const [usuario, setUsuario] = useState(() => {
        const salvo = localStorage.getItem('usuario')
        return salvo ? JSON.parse(salvo) : null
    })

    // Função de Login (Autenticação simulação)
    function login(email, senha) {
        // Validação rígida de credenciais (simulando um backend)
        if (email === 'jonah@clarim.com' && senha === 'arranha123') {
            const dados = { nome: 'J. Jonah Jameson', email }
            
            // Atualiza o estado na memória do React
            setUsuario(dados)
            
            // Persiste no navegador para não deslogar ao recarregar a página
            localStorage.setItem('usuario', JSON.stringify(dados))
            return
        }

        // Se as credenciais falharem, lança um erro para o formulário tratar
        throw new Error('E-mail ou senha incorretos.')
    }

    // Função de Logout (Desconectar)
    function logout() {
        setUsuario(null) // Limpa o estado no React
        localStorage.removeItem('usuario') // Remove do armazenamento do navegador
    }

    // Retorna o Provedor injetando o objeto com { usuario, login, logout }
    // Qualquer componente filho dentro de <AuthProvider> terá acesso a esses 3 itens.
    return (
        <AuthContext.Provider value={{ usuario, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

// 3. Custom Hook (useAuth)
// Uma forma facilitada e segura de consumir o contexto em qualquer componente.
export function useAuth() {
    const contexto = useContext(AuthContext)
    
    // Garante que o desenvolvedor não tente usar o `useAuth()` fora do `<AuthProvider>`
    if (!contexto) {
        throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
    }

    return contexto
}