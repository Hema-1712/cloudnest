import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Row, Col, Card, Button, Form, Alert } from "react-bootstrap";

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const [billing, setBilling] = useState("monthly");

  const plans = [
    {
      name: "Starter",
      monthly: "$9 / month",
      yearly: "$90 / year",
      features: ["1 GB Storage", "10 Downloads / month", "Basic Support", "Secure Payments"],
      button: "Get Started",
    },
    {
      name: "Professional",
      monthly: "$29 / month",
      yearly: "$290 / year",
      features: ["10 GB Storage", "Unlimited Downloads", "Priority Support", "Custom Discounts"],
      button: "Choose Plan",
      popular: true,
    },
    {
      name: "Business",
      monthly: "$59 / month",
      yearly: "$590 / year",
      features: ["50 GB Storage", "Unlimited Downloads", "Dedicated Manager", "Advanced Analytics"],
      button: "Upgrade Now",
    },
  ];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    quantity: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", product: "", quantity: "", message: "" });
  };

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

 
    <section className="py-5">
      <Container>
        {/* Heading */}
        <h2 className="text-center text-light fw-bold mb-3">Flexible Pricing Plans</h2>
        <p className="text-center text-light mb-4">
          Choose a plan that fits your needs. Save more with yearly billing!
        </p>

        {/* Billing Toggle */}
        <div className="d-flex justify-content-center align-items-center mb-5">
          <span className={`me-2 fw-bold ${billing === "monthly" ? "text-primary" : ""}`}>
            Monthly
          </span>
          <Form.Check
            type="switch"
            id="billing-switch"
            checked={billing === "yearly"}
            onChange={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            className="mx-2"
          />
          <span className={`ms-2 fw-bold ${billing === "yearly" ? "text-primary" : ""}`}>
            Yearly <span className="badge bg-success ms-1">Save 20%</span>
          </span>
        </div>

        {/* Pricing Cards */}
        <Row className="g-4">
          {plans.map((plan, index) => (
            <Col md={4} key={index}>
              <Card
                className={`h-100 text-center shadow-sm border-0 ${
                  plan.popular ? "border border-primary" : ""
                }`}
              >
                <Card.Body className="p-4">
                  {plan.popular && (
                    <span className="badge bg-primary text-white mb-3">Most Popular</span>
                  )}
                  <Card.Title className="fw-bold">{plan.name}</Card.Title>
                  <h3 className="my-3 text-primary">
                    {billing === "monthly" ? plan.monthly : plan.yearly}
                  </h3>
                  <ul className="list-unstyled mb-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="mb-2">
                        ✅ {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "primary" : "outline-primary"}
                    size="lg"
                    className="w-100"
                  >
                    {plan.button}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>


    <section className="py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="p-4 shadow-sm bg-white rounded">
              <h3 className="fw-bold text-center text-dark mb-4">Price Inquiry Form</h3>
              <p className="text-center text-dark mb-4">
                Fill in the form below and we’ll get back to you with a custom quote.
              </p>

              {submitted && (
                <Alert variant="success" onClose={() => setSubmitted(false)} dismissible>
                  ✅ Your inquiry has been sent successfully! We’ll contact you soon.
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                {/* Name */}
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Email */}
                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Product */}
                <Form.Group className="mb-3">
                  <Form.Label>Product of Interest</Form.Label>
                  <Form.Control
                    type="text"
                    name="product"
                    placeholder="e.g. Music Pack Pro"
                    value={formData.product}
                    onChange={handleChange}
                  />
                </Form.Group>

                {/* Quantity */}
                <Form.Group className="mb-3">
                  <Form.Label>Estimated Quantity</Form.Label>
                  <Form.Control
                    type="number"
                    name="quantity"
                    placeholder="e.g. 10"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </Form.Group>

                {/* Message */}
                <Form.Group className="mb-3">
                  <Form.Label>Additional Details</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="message"
                    placeholder="Tell us more about your needs"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </Form.Group>

                {/* Submit */}
                <div className="d-grid">
                  <Button type="submit" variant="primary" size="lg">
                    Submit Inquiry
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
 


<section className="py-5 bg-warning mb-5 ">
  <div className="container text-center">
    <h4 className="fw-bold">Stay Updated</h4>
    <p className="text-light">Get the latest updates, offers, and digital product tips.</p>
    <form className="d-flex justify-content-center">
      <input type="email" className="form-control w-50 me-2" placeholder="Enter your email" />
      <button className="btn btn-primary">Subscribe</button>
    </form>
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
    
    export default Shop;
    