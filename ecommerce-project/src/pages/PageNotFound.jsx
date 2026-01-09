import { Header } from '../components/Header';
import './PageNotFound.css';

export function PageNotFound({ cart }) {
  return (
    <>
      <Header cart={cart} />

      <main className="page-not-found">
        <section className="page-not-found-content">
          <h1 className="page-not-found-title">404</h1>
          <p className="page-not-found-text">Page not found</p>
        </section>
      </main>
    </>
  );
}