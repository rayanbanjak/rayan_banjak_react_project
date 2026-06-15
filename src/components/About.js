function About(){
    return(
         <section id="about" className="about section">

      <div className="container section-title" data-aos="fade-up">
        <h2>About</h2>
        <p>I'm Rayan Banjak </p>
        <p> a Computer Science graduate and aspiring Full Stack Web Developer</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row gy-4 justify-content-center">
         
          <div className="col-lg-8 content">
            <h2> Web Developer.</h2>
           
            <div className="row">
              <div className="col-lg-6">
                <ul>

                  <li><i className="bi bi-chevron-right"></i> <strong>Website:</strong> <span><a href="https://github.com/rayanbanjak/" target="_blank" rel="noopener noreferrer">github.com/rayanbanjak</a></span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Phone:</strong> <span>+961 76 021 833</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>City:</strong> <span>Tyre , Lebanon</span></li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul>
                  <li><i className="bi bi-chevron-right"></i> <strong>Age:</strong> <span>23</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Degree:</strong> <span> Bachelor's Degree</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Email:</strong> <span>rayanbanjak88@gmail.com</span></li>
                  <li><i className="bi bi-chevron-right"></i> <strong>Freelance:</strong> <span>Available</span></li>
                </ul>
              </div>
            </div>
            <p className="py-3">
             
             Computer Science graduate passionate about web development.
I enjoy building responsive websites and web applications using HTML, CSS, JavaScript,React,
PHP, Laravel, and MySQL. Through academic and personal projects, I have gained
experience in frontend and backend development, database design, and teamwork.
I am currently seeking opportunities to grow as a software developer and contribute
to real-world projects
</p>
          </div>
        </div>

      </div>

    </section>
    );

};
export default About;