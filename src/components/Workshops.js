
function Workshops() {
  return (
    <section
      id="certifications"
      className="certifications section light-background"
    >
      <div className="container section-title" data-aos="fade-up">
        <h2>Certifications & Workshops</h2>
        <p>
          Continuous learning and professional workshops I have completed at
          Al Maaref University
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-4 justify-content-center">

          
          <div
            className="col-lg-5 col-md-6"
            data-aos="fade-up"
            data-aos-delay="100">
            <div className="card h-100 border-0 shadow-sm p-4 certification-card">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <div className="cert-icon me-3">
                    <i className="bi bi-shield-check"></i>
                  </div>

                  <div>
                    <h4
                      className="card-title fw-bold mb-0"
                      style={{
                        color: "var(--heading-color)",
                        fontSize: "1.25rem",
                      }}
                    >
                      Secure Code Workshop
                    </h4>

                    <span
                      className="text-muted"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Professional Training
                    </span>
                  </div>
                </div>

                <p className="card-text text-muted mb-0">
                  Completed training on secure coding practices and secure code
                  for backend systems.
                </p>
              </div>
            </div>
          </div>

      
          <div
            className="col-lg-5 col-md-6"
            data-aos="fade-up"
            data-aos-delay="200">
            <div className="card h-100 border-0 shadow-sm p-4 certification-card">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <div className="cert-icon me-3">
                    <i className="bi bi-cpu"></i>
                  </div>

                  <div>
                    <h4
                      className="card-title fw-bold mb-0"
                      style={{
                        color: "var(--heading-color)",
                        fontSize: "1.25rem",
                      }}
                    >
                      AI Tools Workshop
                    </h4>

                    <span
                      className="text-muted"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Practical Workshop
                    </span>
                  </div>
                </div>

                <p className="card-text text-muted mb-0">
                  Hands-on experience with modern AI tools and leveraging AI
                  assistants to optimize developer workflows.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Workshops;

