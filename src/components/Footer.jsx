import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__info">
          <h3 className="footer__title">Biblioteca Digital</h3>
          <p className="footer__text">Tu portal de lectura favorito en React.</p>
        </div>
        <div className="footer__copy">
          <p>© 2026 - Proyecto Final de React - Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;