import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function Sifrina() {
  return (
    <div className="app-shell">
      <Header />
      <div className="banner">
        <h1>Angélica y Vadiño💔</h1>
      </div>
      <div className="button-group">
        <Link className="button-87" to="/sifrina/posts">
          Textos que te he escrito
        </Link>
        <Link className="button-87" to="/sifrina/photos">
          Nuestras fotos
        </Link>
      </div>
    </div>
  );
}
