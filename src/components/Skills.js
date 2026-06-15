function Skills() {
  return (
    <section id="skills" className="skills section">

      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p></p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row">
          <div className="col-lg-6">
            <div className="skills-category" data-aos="fade-up" data-aos-delay="200">
              <h3>Front-end Development</h3>
              <div className="skills-animation">
                
                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>HTML/CSS</h4>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "85%" }}
                      aria-valuenow="85"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>JavaScript</h4>
                    <span className="skill-percentage">75%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "75%" }}
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>React</h4>
                    <span className="skill-percentage">15%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "15%" }}
                      aria-valuenow="15"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="skills-category" data-aos="fade-up" data-aos-delay="300">
              <h3>Back-end Development</h3>
              <div className="skills-animation">

                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>PHP</h4>
                    <span className="skill-percentage">75%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "75%" }}
                      aria-valuenow="75"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>Python</h4>
                    <span className="skill-percentage">70%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "70%" }}
                      aria-valuenow="70"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4>Laravel</h4>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress-bar-wrap">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: "85%" }}
                      aria-valuenow="85"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;