import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/aa.jpg';
import aimage1 from '../assets/images/a.jpg';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
    return (
          <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg    px-4" style={{ backgroundColor:'#6C63FF' }} data-aos="fade-right">
              <div className="container-fluid">
                <Link className="navbar-brand text-white" to="/">CLOUDNEST</Link>
                <Link to="/">
                                        <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                        </Link>
                <button className="navbar-toggler justify-content-end  bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                  <span className="navbar-toggler-icon"></span>
                </button>
      
                <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                  <ul className="navbar-nav">
                    <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                                    <li className="nav-item mx-2"><Link to="/shop" className="nav-link text-white">OUR PRICING</Link></li>
    
                    <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
    
                     <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                    <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                    <li className="nav-item mx-2"><Link to="/test" className="nav-link text-white">TESTIMONIALS</Link></li>
                    <li className="nav-item mx-2"><Link to="/fa" className="nav-link text-white">FAQ</Link></li>
    
                     <li className="nav-item mx-2"><Link to="/Signin" className="nav-link text-white">SIGNIN</Link></li>
    
                                     <li className="nav-item mx-2"><Link to="/login" className="nav-link text-white">GET STARTED</Link></li>
    
    
    
    
                  </ul>
                    
                </div>
              
              </div>
               
          </nav>
<div className="container mt-5 mb-5">
  <img src={aimage} className='img-fluid' alt='cloudnestimage' style={{borderRadius:'12px'}}/>

</div>
 <div className="container py-5 text-light">
      {/* Page Title */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">About CloudNest</h2>
        <p className="text-light">
          Learn more about who we are, what we do, and why we built CloudNest.
        </p>
      </div>

      <div className="row align-items-center mb-5">
        {/* About Text */}
        <div className="col-md-6">
          <h3 className="fw-semibold text-light">Our Story</h3>
          <p className=' text-light'>
            CloudNest was created with a simple vision: to make digital downloads
            fast, secure, and accessible for everyone. From ebooks to music,
            design assets, software, and templates, our platform offers a
            seamless experience for creators and customers alike.
          </p>
          <p className=' text-light'>
            We believe in empowering creators to share their work globally while
            giving customers instant, reliable access to the digital products
            they love.
          </p>
        </div>

        {/* About Image */}
        <div className="col-md-6 text-center">
          <img
            src={aimage1}
            alt="About CloudNest"
            className="img-fluid rounded shadow"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="row text-center mb-5">
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100">
            <h4 className="fw-semibold  text-light">Our Mission</h4>
            <p className="text-light">
              To build the most trusted digital download marketplace where
              creators and customers connect effortlessly.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100">
            <h4 className="fw-semibold  text-light">Our Vision</h4>
            <p className="text-light">
              A world where every digital product is just one click away,
              securely stored in the cloud for everyone.
            </p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-5">
        <h3 className="text-center fw-semibold  text-light mb-4">Our Core Values</h3>
        <div className="row text-center g-4">
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <i className="bi bi-shield-check fs-2 text-primary"></i>
              <h5 className="mt-3  text-light">Trust & Security</h5>
              <p className="text-light">
                Your purchases are protected, and your files are safe in the
                cloud.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <i className="bi bi-lightning-charge fs-2 text-warning"></i>
              <h5 className="mt-3  text-light">Instant Access</h5>
              <p className="text-light">
                Download your digital products instantly, anytime, anywhere.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <i className="bi bi-people fs-2 text-success"></i>
              <h5 className="mt-3  text-light">Community First</h5>
              <p className="text-light">
                We support creators and customers by fostering a global digital
                community.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-5">
        <h4 className="fw-semibold  text-light">Join CloudNest Today</h4>
        <p className="text-light">
          Discover, download, and share digital products with ease.
        </p>
        <Link to="/signin" className="btn btn-primary">
          Get Started
        </Link>
      </div>
    </div>

            {/* Footer */}
          <footer>
            <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
              
                            <div className="footer-links">
  <h3>CLOUDNEST</h3>
     <p>Your Digital Downloads, One Click Away.</p>
     </div>
                               <div className="footer-links">
                                <h4>
                                 COMPANY 
                                </h4>
  
                <ul>
                   <li><a href="#">About Us</a></li>
                <li><a href="#" >Careers</a></li>
                <li><a href="#" >Blog</a></li>
                <li><a href="#" >Contact</a></li>
  
                </ul>
              </div>
                 
    
              <div className="footer-links">
                <h3>SHOP</h3>
                <ul>
                  <li><a href="#" >All Products</a></li>
                <li><a href="#" >Categories</a></li>
                <li><a href="#" >Best Sellers</a></li>
                <li><a href="#" >New Arrivals</a></li>
                </ul>
              </div>
    
              <div className="footer-links">
                <h3>SUPPORT</h3>
                <ul>
                 <li><a href="#" >Help Center</a></li>
                <li><a href="#" >FAQs</a></li>
                <li><a href="#" >Privacy Policy</a></li>
                <li><a href="#" >Terms & Conditions</a></li>
              </ul>
  
              </div>
  
              <div className="footer-links">
                <h4 className="text-white mb-3">Stay Updated</h4>
                <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
                <form className="d-flex flex-column flex-sm-row gap-2">
                  <input type="email" className="form-control" placeholder="Enter your email" required />
                  <button className="btn btn-danger">Subscribe</button>
                </form>
              </div>
            </div>
           <div className="footer-bottom"data-aos="flip-right">
                         <div className="icons"data-aos="flip-right">
                          <i className="bi bi-facebook"></i>
                          <i className="bi bi-linkedin"></i>
                          <i className="bi bi-pinterest"></i>
                          <i className="bi bi-whatsapp"></i>
                          <i className="bi bi-instagram"></i>
                        </div>
                           <p>CLOUDNEST&copy; 2025 All rights reserved.</p>
                           </div>
          </footer>
        </>
      );
    }
    
    export default About;
    