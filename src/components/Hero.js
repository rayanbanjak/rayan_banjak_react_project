import { useEffect, useRef } from "react";
import Typed from "typed.js";
import AOS from "aos";
import "aos/dist/aos.css";

import backgroundImage from "../assets/background_image.png";

function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

   
    const typed = new Typed(typedRef.current, {
      strings: ["Web Developer"],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1000,
      loop: true,
      showCursor: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
   <section
  id="hero"
  className="hero"
  style={{
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
  }}
>
  <div className="container h-100 d-flex justify-content-center align-items-center">
    <div className="text-center">
      <h2>Rayan Banjak</h2>
      <p>
        I'm <span ref={typedRef}></span>
      </p>
     
    </div>
  </div>
</section>
  );
}

export default Hero;