function Services(){
    return(
        <section id="services" className="services section">

    
      <div className="container section-title" data-aos="fade-up">
        <h2>Services</h2>
        <p>Professional services tailored to build, optimize, and maintain your web applications</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">

        <div className="row g-5">

       
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <div className="service-item">
              <div className="service-icon">
                <i className="bi bi-laptop"></i>
              </div>
               <div className="service-content">
                <h3><a href="service-details.html">Web Development</a></h3>
                <p>Building modern, fast, and secure web applications with clean code, optimal performance, and seamless user experiences tailored to your needs.</p>
               
              </div>
            </div>
          </div>

    
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <div className="service-item">
              <div className="service-icon">
                <i className="bi bi-code-slash"></i>
              </div>
              <div className="service-content">
                <h3><a href="service-details.html">Laravel Development</a></h3>
                <p>Developing robust backend solutions, secure APIs, and custom web portals leveraging the power and elegance of the Laravel framework.</p>
               
              </div>
            </div>
          </div>

     
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
            <div className="service-item">
              <div className="service-icon">
                <i className="bi bi-database"></i>
              </div>
              <div className="service-content">
                <h3><a href="service-details.html">Database Design</a></h3>
                <p>Designing efficient relational schemas, optimizing MySQL queries, and ensuring data integrity, security, and scalability for your projects.</p>
               
              </div>
            </div>
          </div>

         
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="400">
            <div className="service-item">
              <div className="service-icon">
                <i className="bi bi-phone"></i>
              </div>
              <div className="service-content">
                <h3><a href="service-details.html">Responsive Design</a></h3>
                <p>Creating user interfaces that render beautifully across all devices, ensuring accessibility and mobile-friendliness for every visitor.</p>
                
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
    )

}
export default Services;