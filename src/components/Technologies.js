function Technologies() {
  return (
    <section id="technologies" className="technologies section light-background">

      <div className="container section-title" data-aos="fade-up">
        <h2>Technologies</h2>
        <p>
          A summary of the languages, frameworks, and developer tools I use
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-4">
          <div
            className="col-lg-4 col-md-6"
            data-aos="fade-up"
            data-aos-delay="100">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body text-center">
                <div className="tech-icon mb-3">
                  <i className="bi bi-window-sidebar"></i>
                </div>

                <h4
                  className="card-title fw-bold mb-3"
                  style={{ color: "var(--heading-color)" }}
                >
                  Frontend
                </h4>

                <p className="card-text text-muted mb-0">
                  HTML, CSS, JavaScript, Bootstrap, React
                </p>
              </div>
            </div>
          </div>

         
          <div
            className="col-lg-4 col-md-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body text-center">
                <div className="tech-icon mb-3">
                  <i className="bi bi-server"></i>
                </div>

                <h4
                  className="card-title fw-bold mb-3"
                  style={{ color: "var(--heading-color)" }}
                >
                  Backend
                </h4>

                <p className="card-text text-muted mb-0">
                  PHP, Laravel
                </p>
              </div>
            </div>
          </div>

          <div
            className="col-lg-4 col-md-6"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body text-center">
                <div className="tech-icon mb-3">
                  <i className="bi bi-database"></i>
                </div>

                <h4
                  className="card-title fw-bold mb-3"
                  style={{ color: "var(--heading-color)" }}
                >
                  Database
                </h4>

                <p className="card-text text-muted mb-0">
                  MySQL
                </p>
              </div>
            </div>
          </div>

       
          <div
            className="col-lg-6 col-md-6"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body text-center">
                <div className="tech-icon mb-3">
                  <i className="bi bi-tools"></i>
                </div>

                <h4
                  className="card-title fw-bold mb-3"
                  style={{ color: "var(--heading-color)" }}
                >
                  Tools & Platforms
                </h4>

                <p className="card-text text-muted mb-0">
                  Git, GitHub, VS Code
                </p>
              </div>
            </div>
          </div>

        
          <div
            className="col-lg-6 col-md-12"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body text-center">
                <div className="tech-icon mb-3">
                  <i className="bi bi-code-square"></i>
                </div>

                <h4
                  className="card-title fw-bold mb-3"
                  style={{ color: "var(--heading-color)" }}
                >
                  Languages
                </h4>

                <p className="card-text text-muted mb-0">
                  Java, C++, C
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Technologies;