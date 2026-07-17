import './Header.css'

function Header({ tema, aoAlternarTema }) {
    const hoje = new Date().toLocaleDateString('pt-BR', { 
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
    });

    return (
        <header className="cabecalho">
            <div className="cabecalho__faixa">
                <span>Edição de Nova York</span>
                <span>{hoje}</span>
                <span>U$ 1,50</span>
                <button className='cabecalho__tema' onClick={aoAlternarTema}>
                    {tema === 'light' ? 'Escuro' : 'Claro'}
                </button>
            </div>

            <h1 className="cabecalho_titulo"><a href="./">O Clarim Diário</a></h1>
            <p className="cabecalho_lema">A verdade doa a quem doer - Inclusive a certos aracnídeos</p>

            <nav className="cabecalho__menu">
                <a href="#">Cidade</a>
                <a href="#">Ameaças Urbanas</a>
                <a href="#">Opinião do Editor</a>
                <a href="#">Esporte</a>
                <a href="#">Classificados</a>
            </nav>

        </header>
    )
}

export default Header