function Resume(){
    return(
         <section id="resume" className="resume section">

      <div className="container section-title" data-aos="fade-up">
        <h2>Resume</h2>
        <p></p>
      </div>

      <div className="container">

        <div className="row">

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <h3 className="resume-title"><i className="bi bi-person-badge"></i> Summary</h3>

            <div className="resume-item pb-0">
              <div className="resume-card">
                <h4>Rayan Banjak</h4>
                <p><em>Passionate web developer with experience in both frontend and backend technologies.</em></p>
                <ul>
                  <li><i className="bi bi-geo-alt"></i> Tyre, Lebanon</li>
                  <li><i className="bi bi-telephone"></i> (+961) 76 021 833</li>
                  <li><i className="bi bi-envelope"></i> rayanbanjak88@gmail.com</li>
                </ul>
              </div>
            </div>

            <h3 className="resume-title"><i className="bi bi-mortarboard"></i> Education</h3>
            <div className="resume-item">
              <div className="resume-card">
                <h4>Bachelor of Science in Computer Science</h4>
                <h5>2023 - 2026</h5>
                <p><em>Al Maaref University, Beirut</em></p>
              </div>
            </div>

          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <h3 className="resume-title"><i className="bi bi-code-slash"></i> Projects</h3>

            <div className="resume-item">
              <div className="resume-card">
                <h4>Academic Projects</h4>
                <h5>2023 - Present</h5>
                <ul>
                  <li><i className="bi bi-check2-circle"></i> Developed web applications using Laravel and PHP.</li>
                  <li><i className="bi bi-check2-circle"></i> Worked on team-based software engineering projects.</li>
                  <li><i className="bi bi-check2-circle"></i> Designed and implemented MySQL databases.</li>
                  <li><i className="bi bi-check2-circle"></i> Built responsive user interfaces using HTML, CSS, and JavaScript.</li>
                </ul>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
    );
}
export default Resume;