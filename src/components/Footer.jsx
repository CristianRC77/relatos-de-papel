function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Pie de página">
      <div className="container site-footer__content">
        <p className="site-footer__brand">Relatos de Papel</p>
        <p className="site-footer__copy">
          &copy; {currentYear} Mi Tienda de Libros. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;