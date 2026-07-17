import './Footer.css'

function Footer() {
    return (
        <footer className="rodape">
            <div className='rodape__colunas'>
                <div className="rodape__coluna">
                    <h4><strong><a href="./">Clarim Diário</a></strong></h4>
                    <p>Alta Credibilidade, Dirigo J. Jonah Jameson</p>
                </div>
                <div className="rodape__coluna">
                    <h4>Editoriais</h4>
                    <a href="#">Cidade</a>
                    <a href="#">Ameaças Urbanas</a>
                    <a href="#">Opinião do Editor</a>
                    <a href="#">Esportes</a>
                    <a href="#">Classificados</a>
                </div>
                <div className="rodape__coluna">
                    <h4>Institucional</h4>
                    <a href="#">Termos de Uso</a>
                    <a href="#">Privacidade</a>
                    <a href="#">Quem Somos</a>
                    <a href="#">Contato</a>
                    <a href="/cadastro">Cadastro</a>
                </div>
            </div>
        </footer>
    )
}
export default Footer;