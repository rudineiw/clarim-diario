import './NewsCard.css';

function NewsCard({ categoria, titulo, resumo }) {
  return (
    <article className="card">
      <span className="card__categoria">{categoria}</span>
      <h3 className="card__titulo">{titulo}</h3>
      {/* O resumo só aparece quando existir */}
      {resumo && <p className="card__resumo">{resumo}</p>}
    </article>
  );
}
export default NewsCard;