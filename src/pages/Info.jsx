import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { INFO_PAGES } from '../data/infoPages';
import './Info.css';

// One page template for every footer link (About, Terms, FAQ, …)
export default function Info() {
  const { slug } = useParams();
  const page = INFO_PAGES[slug];
  if (!page) return <Navigate to="/" replace />;

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: page.group, to: '/' }, { label: page.title }]} />
      <article className="container info">
        <h1 className="display info__title">{page.title}</h1>
        {page.intro && <p className="info__intro">{page.intro}</p>}
        {page.sections.map((s, i) => (
          <section key={s.h ?? i} className="info__section">
            {s.h && <h2 className="info__h">{s.h}</h2>}
            {s.p && <p>{s.p}</p>}
            {s.list && <ul className="info__list">{s.list.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        {page.cta && <Link to={page.cta.to} className="btn btn--black info__cta">{page.cta.label}</Link>}
      </article>
    </main>
  );
}
