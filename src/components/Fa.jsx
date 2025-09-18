import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Fa() {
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

 <div className="container py-5">
      {/* Page Title */}
      <div className="text-center text-light mb-5">
        <h2 className="fw-bold">Frequently Asked Questions</h2>
        <p className="text-light">Find answers to common questions about CloudNest.</p>
      </div>

      {/* FAQ Accordion */}
      <div className="accordion" id="faqAccordion">

        {/* Question 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              How do I purchase and download a product?
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            aria-labelledby="headingOne"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Simply browse our products, add them to your cart, and proceed to checkout.  
              Once your payment is confirmed, you’ll receive an instant download link in your account and email.
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              What file formats are available?
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            aria-labelledby="headingTwo"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              We provide files in multiple formats depending on the product type,  
              such as PDF, MP3, ZIP, PNG, DOCX, or software installation files.
            </div>
          </div>
        </div>

        {/* Question 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Can I re-download my purchased products later?
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            aria-labelledby="headingThree"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Yes! All purchased products remain available in your CloudNest account under “My Downloads.”  
              You can re-download anytime.
            </div>
          </div>
        </div>

        {/* Question 4 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFour">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              What payment methods do you accept?
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            aria-labelledby="headingFour"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              We accept credit/debit cards, PayPal, and digital wallets.  
              Payments are processed securely through our trusted providers.
            </div>
          </div>
        </div>

        {/* Question 5 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFive">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFive"
              aria-expanded="false"
              aria-controls="collapseFive"
            >
              Can I get a refund after purchase?
            </button>
          </h2>
          <div
            id="collapseFive"
            className="accordion-collapse collapse"
            aria-labelledby="headingFive"
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body">
              Due to the nature of digital products, all sales are final.  
              However, if you face issues with your download, contact our support team for assistance.
            </div>
          </div>
        </div>

      </div>
    </div>

<div className="container py-5">
      {/* Page Title */}
      <div className="text-center text-light mb-5">
        <h2 className="fw-bold">Help & Support</h2>
        <p className="text-light">
          Need assistance? We’re here to help you with downloads, payments, and more.
        </p>
      </div>

      <div className="row g-4">
        {/* Contact Support */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <i className="bi bi-headset fs-1 text-primary"></i>
              <h5 className="mt-3">Contact Support</h5>
              <p className="text-muted">
                Reach out to our support team for quick resolutions.
              </p>
              <a href="mailto:support@cloudnest.com" className="btn btn-primary">
                Email Us
              </a>
            </div>
          </div>
        </div>

        {/* Knowledge Base */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <i className="bi bi-book fs-1 text-success"></i>
              <h5 className="mt-3">Knowledge Base</h5>
              <p className="text-muted">
                Browse guides, FAQs, and tutorials to solve common issues.
              </p>
              <a href="/faq" className="btn btn-success">
                Visit FAQ
              </a>
            </div>
          </div>
        </div>

        {/* Live Chat */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <i className="bi bi-chat-dots fs-1 text-info"></i>
              <h5 className="mt-3">Live Chat</h5>
              <p className="text-muted">
                Connect with our team in real-time for instant support.
              </p>
              <a href="#" className="btn btn-info text-white">
                Start Chat
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Extra Section */}
      <div className="row mt-5">
        <div className="col text-center text-light">
          <h5 className="fw-semibold">Still need help?</h5>
          <p className="text-light">
            Send us a message and we’ll get back to you as soon as possible.
          </p>
          <a href="mailto:support@cloudnest.com" className="btn btn-primary">
            Get in Touch
          </a>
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
    
    export default Fa;
    