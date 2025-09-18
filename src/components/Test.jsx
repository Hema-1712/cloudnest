import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import CountUp from "react-countup";


function Test() {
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

    <div className="text-light py-5">
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-light">What Our Customers Say</h2>
          <p className="text-light">
            Trusted by creators and customers worldwide.
          </p>
        </div>

        <div className="row g-4">
          {/* Testimonial 1 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                
                <h6 className="fw-semibold">Sarah Johnson</h6>
                <p className="text-muted small">Freelance Designer</p>
                <p className="fst-italic">
                  "CloudNest has completely changed the way I access design
                  assets. Super fast downloads and a huge variety of products!"
                </p>
                <div className="text-warning">
                  ★★★★★
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
               
                <h6 className="fw-semibold">David Lee</h6>
                <p className="text-muted small">Musician</p>
                <p className="fst-italic">
                  "I love how simple it is to buy and download music packs.
                  CloudNest is my go-to platform for all my digital needs."
                </p>
                <div className="text-warning">
                  ★★★★★
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                
                <h6 className="fw-semibold">Emily Carter</h6>
                <p className="text-muted small">Writer</p>
                <p className="fst-italic">
                  "The eBook selection is amazing. I was able to find resources
                  that helped me finish my novel in record time."
                </p>
                <div className="text-warning">
                  ★★★★★
                </div>
              </div>
            </div>
          </div>
        </div>
<div className="py-5 bg-white mt-5 mb-5">
      <div className="container">
        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Customers & Global Reach</h2>
          <p className="text-muted">
            CloudNest is trusted by creators, businesses, and learners across the world.
          </p>
        </div>

        {/* Stats */}
     <div className="row text-center g-4">
  <div className="col-md-3 col-6">
    <h2 className="fw-bold text-primary">
      <CountUp end={50000} duration={3} />+
    </h2>
    <p className="text-muted mb-0">Happy Customers</p>
  </div>
  <div className="col-md-3 col-6">
    <h2 className="fw-bold text-success">
      <CountUp end={120} duration={3} />+
    </h2>
    <p className="text-muted mb-0">Countries Served</p>
  </div>
  <div className="col-md-3 col-6">
    <h2 className="fw-bold text-warning">
      <CountUp end={1000000} duration={3} />+
    </h2>
    <p className="text-muted mb-0">Downloads</p>
  </div>
  <div className="col-md-3 col-6">
    <h2 className="fw-bold text-danger">
      <CountUp end={500} duration={3} />+
    </h2>
    <p className="text-muted mb-0">Creators & Partners</p>
  </div>
</div>

        </div>
    </div>
        {/* CTA */}
        <div className="text-center mt-5">
          <h5 className="fw-semibold text-light">Join thousands of happy customers!</h5>
          <Link to="/signin" className="btn btn-primary mt-3">
            Get Started
          </Link>
        </div>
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
    
    export default Test;
    