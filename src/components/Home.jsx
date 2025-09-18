import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import heroImg from '../assets/images/h1.jpg';
import heroImg1 from '../assets/images/p1.jpg';
import heroImg2 from '../assets/images/p2.jpg';
import heroImg3 from '../assets/images/p3.jpg';
import heroImg4 from '../assets/images/p4.jpg';

import { Container, Row, Col } from "react-bootstrap";
import { FaCreditCard, FaTags, FaShoppingCart, FaDownload, FaUserAlt, FaLock } from "react-icons/fa";
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const features = [
    {
      icon: <FaCreditCard size={30} className="text-primary mb-3" />,
      title: "Get paid effortlessly",
      desc: "Provides flexible payment options, including PayPal, Stripe, Apple Pay, Google Pay, and subscriptions. Customers get a range of ways to pay that suits them best."
    },
    {
      icon: <FaTags size={30} className="text-primary mb-3" />,
      title: "Easily offer discounts",
      desc: "Effortlessly create customizable discount codes with options for one-time discounts, maximum limits, and custom date ranges."
    },
    {
      icon: <FaShoppingCart size={30} className="text-primary mb-3" />,
      title: "Not just a payment form",
      desc: "With a full shopping cart system, you can sell and manage digital products with ease. A simple, customizable platform built for selling digital goods online."
    },
    {
      icon: <FaDownload size={30} className="text-primary mb-3" />,
      title: "Unlimited file downloads",
      desc: "No extra bandwidth charges. Sell and distribute your digital products freely without worrying about additional data transfer fees."
    },
    {
      icon: <FaUserAlt size={30} className="text-primary mb-3" />,
      title: "Customer-first focus",
      desc: "Designed with customers in mind. A clean experience ensures users can buy, download, and access products smoothly."
    },
    {
      icon: <FaLock size={30} className="text-primary mb-3" />,
      title: "Automatic access control",
      desc: "Securely manage who gets access to downloads with automatic checks, protecting your digital products at every step."
    }
  ];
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
 <section
        className="text-center text-light d-flex align-items-center mt-5 mb-5"
        style={{
          minHeight: "80vh",
          background: "linear-gradient(135deg, #ff6363ff, #4ec8c2ff)",
        }}
      >
        <div className="container" data-aos="fade-up">
          <h1 className="fw-bold display-4">Your Digital Downloads, One Click Away</h1>
          <p className="lead mt-3">
            Explore, buy, and download instantly from our global marketplace of
            ebooks, music, templates, and more.
          </p>
          <div className="mt-4">
            <Link to="/shop" className="btn btn-warning me-3">
              Explore Products
            </Link>
            <Link to="/signin" className="btn btn-outline-light">
              Get Started
            </Link>
          </div>
          <img
            src={heroImg}
            alt="CloudNest Hero"
            className="img-fluid mt-5"
            style={{ maxHeight: "350px" }}
          />
        </div>
      </section>


  

    <section className="py-5">
      <Container>
        <h2 className="text-center text-light mb-5 fw-bold">Powerful Features for Your Digital Store</h2>
        <Row>
          {features.map((feature, index) => (
            <Col md={6} lg={4} key={index} className="mb-4 d-flex">
              <div className="p-4 bg-white shadow-sm rounded flex-fill">
                {feature.icon}
                <h5 className="fw-bold">{feature.title}</h5>
                <p className="text-dark">{feature.desc}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
 

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose CloudNest?</h2>
            <p className="text-muted">
              Designed for creators, learners, and businesses worldwide.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4 text-center" data-aos="zoom-in">
              <i className="bi bi-lightning-charge-fill text-primary fs-1"></i>
              <h5 className="mt-3 fw-semibold">Instant Downloads</h5>
              <p className="text-muted">Access your files anytime, anywhere.</p>
            </div>
            <div className="col-md-4 text-center" data-aos="zoom-in" data-aos-delay="200">
              <i className="bi bi-globe text-success fs-1"></i>
              <h5 className="mt-3 fw-semibold">Global Marketplace</h5>
              <p className="text-muted">Trusted by thousands across 120+ countries.</p>
            </div>
            <div className="col-md-4 text-center" data-aos="zoom-in" data-aos-delay="400">
              <i className="bi bi-lock-fill text-danger fs-1"></i>
              <h5 className="mt-3 fw-semibold">Secure & Reliable</h5>
              <p className="text-muted">Your downloads are protected and safe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-light">Popular Products</h2>
            <p className="text-light">Top-selling digital downloads loved by our users.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <img
                  src={heroImg1}
                  className="img-fluid"
                  alt="Product"
                />
                <div className="card-body text-center">
                  <h6>Ebook: Design Guide</h6>
                  <p className="text-muted small">₹499</p>
                  <button className="btn btn-primary btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <img
                  src={heroImg2}
                  className="img-fluid"
                  alt="Product"
                />
                <div className="card-body text-center">
                  <h6>Music Pack</h6>
                  <p className="text-muted small">₹299</p>
                  <button className="btn btn-primary btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <img
                  src={heroImg3}
                  className="img-fluid"
                  alt="Product"
                />
                <div className="card-body text-center">
                  <h6>UI Template</h6>
                  <p className="text-muted small">₹799</p>
                  <button className="btn btn-primary btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100">
                <img
                  src={heroImg4}
                  className="img-fluid"
                  alt="Product"
                />
                <div className="card-body text-center">
                  <h6>Software Tool</h6>
                  <p className="text-muted small">₹999</p>
                  <button className="btn btn-primary btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-5 text-center text-light mb-5"
        style={{ backgroundColor: "#04573bff" }}
      >
        <div className="container" data-aos="fade-up">
          <h2 className="fw-bold text-light">Join Thousands of Happy Customers</h2>
          <p className="mb-4 text-light">Start your journey with CloudNest today.</p>
          <Link to="/signin" className="btn btn-warning">
            Get Started
          </Link>
        </div>
      </section>
<section className="text-center py-5 bg-warning text-white mt-5 mb-5">
  <div className="container">
    <h2 className="fw-bold">Ready to Start Selling?</h2>
    <p>Join thousands of creators already using CloudNest.</p>
    <Link to="/signup" className="btn btn-primary btn-lg mt-3">Create Your Store</Link>
  </div>
</section>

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
    
    export default Home;
    