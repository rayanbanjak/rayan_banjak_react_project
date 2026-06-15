import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Rayan
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/skills">
                Skills
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/technologies">
                Technologies
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/resume">
                Resume
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/workshops">
                Certifications
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;




// function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg fixed-top">
//       <div className="container">

     
//         <a className="navbar-brand fw-bold" href="#hero">
//          Rayan Banjak 
//         </a>

       
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

    
//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto text-center">

//             <li className="nav-item">
//               <a className="nav-link" href="#hero">Home</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#about">About</a>
//             </li>
//              <li className="nav-item">
//               <a className="nav-link" href="#skills">Skills</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#technologies">Technologies</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#resume">Resume</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#services">Services</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#certifications">Certifications</a>
//             </li>

//             <li className="nav-item">
//               <a className="nav-link" href="#contact">Contact</a>
//             </li>

//           </ul>
//         </div>

//       </div>
//     </nav>
//   );
// }
// export default Navbar;