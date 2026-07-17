import { useParams, Link } from 'react-router-dom';
import { noticias } from '../../data/noticias';
import './Materia.css'

function Materia() {
    const { id } = useParams()
    
    const noticia = noticias.find(n => n.id === Number(id))
    
    if(!noticia){
        return(
            <main className="container">
                <h1>Nada encontrado!</h1>
                <p>Nem o Homem-Arranha localizou essa matéria!</p>
                <p><Link to="/">Voltar ao início</Link></p>
            </main>
        )
    }

    return (
        <main className='container materia'>
            <Link to="/" className='materia__voltar'>Voltar a capa</Link>
            <span className='materia__categoria'>{noticia.categoria}</span>
            <h1>{noticia.titulo}</h1>
            <p className='materia__resumo'>{noticia.resumo}</p>
            <div className='materia__texto'>
                <p>{noticia.texto}</p>
            </div>
        </main>
    )

}

export default Materia