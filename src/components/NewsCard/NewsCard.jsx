import { Link } from 'react-router-dom';
import './NewsCard.css';

function NewsCard({ id, categoria, titulo, resumo }) {
    return (
        <article className="card">
            <span className="card__categoria">{categoria}</span>
            <h2 className="card__titulo"><Link to={`/materia/${id}`} className="card__ler">{titulo}</Link></h2>
            {resumo && <p className="card__resumo">{resumo}</p>}
        </article>
    );
}
export default NewsCard;