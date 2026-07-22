import { useAuth } from '../../contexts/AuthContext'

function Painel() {
    const { usuario } = useAuth()

    return (
        <main className='container' style={{ padding: '32px 15px' }}>
            <h1>Área do assinante</h1>
            <p>Bem-vindo de volta, {usuario.nome}!</p>
            <p>Sua versão exclusiva do jornal em primeira mão.</p>
        </main>
    )

}

export default Painel