function Footer(){
    return(
    <footer id="footer" className="footer position-relative light-background">
    <div className="container">
      <h3 className="sitename">Rayan Banjak </h3>
    
      <div className="social-links d-flex justify-content-center">
        <a href="https://github.com/rayanbanjak/" target="_blank" rel="noopener noreferrer"><i className="bi bi-github"></i></a>
        <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin"></i></a>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram"></i></a>
        <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer"><i className="bi bi-facebook"></i></a>
      </div>
      <div className="container">
        <div className="copyright">
          <span>Copyright</span> <strong className="px-1 sitename">Rayan Banjak</strong> <span>All Rights Reserved</span>
        </div>
        
      </div>
    </div>
  </footer>
    );
}
export default Footer;