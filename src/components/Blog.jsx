import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import bimage1 from '../assets/images/b1.jpg';
import bimage2 from '../assets/images/b2.jpg';
import bimage3 from '../assets/images/b3.jpg';

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const posts = [
    {
      id: 1,
      title: "Top 5 Benefits of Selling Digital Downloads",
      excerpt:
        "Discover why more creators are turning to digital products. Low cost, high scalability, and instant delivery are just the start!",
      image: bimage1,
      link: "#",
    },
    {
      id: 2,
      title: "How to Grow Your Online Store with CloudNest",
      excerpt:
        "A step-by-step guide to launching and scaling your digital download business with CloudNest’s powerful tools.",
      image: bimage2,
      link: "#",
    },
    {
      id: 3,
      title: "Boosting Sales with Digital Marketing",
      excerpt:
        "From SEO to social media campaigns, learn how to promote your digital products effectively.",
      image: bimage3,
      link: "#",
    },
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

  

    <div className="py-5 text-light">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-light">Our Blog</h2>
          <p className="text-light">
            Insights, tips, and updates to help you succeed with digital downloads.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="row g-4">
          {posts.map((post) => (
            <div key={post.id} className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={post.image}
                  className="img-fluid"
                  alt={post.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted">{post.excerpt}</p>
                  <a href={post.link} className="btn btn-primary">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
    
      {/* Sidebar Section */}
        <div className="row mt-5">
          <div className="col-md-8">
            <h4 className="fw-bold mb-3 text-light">Latest Articles</h4>
            <ul className="list-group">
              <li className="list-group-item">🎨 Designing Digital Products that Sell</li>
              <li className="list-group-item">📈 Marketing Hacks for Creators</li>
              <li className="list-group-item">💻 Tools Every Digital Entrepreneur Needs</li>
              <li className="list-group-item">🌍 Reaching Global Customers with CloudNest</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h4 className="fw-bold mb-3 text-light">Categories</h4>
            <ul className="list-group">
              <li className="list-group-item">Ebooks</li>
              <li className="list-group-item">Design Templates</li>
              <li className="list-group-item">Music & Audio</li>
              <li className="list-group-item">Software & Tools</li>
            </ul>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="bg-white shadow-sm p-5 rounded mt-5 text-center">
          <h4 className="fw-bold">📩 Stay Updated!</h4>
          <p className="text-muted">
            Subscribe to our newsletter and never miss the latest tips, guides & offers.
          </p>
          <form className="d-flex flex-column flex-sm-row justify-content-center gap-2">
            <input
              type="email"
              className="form-control w-50"
              placeholder="Enter your email"
              required
            />
            <button className="btn btn-primary">Subscribe</button>
          </form>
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
    
    export default Blog;
    