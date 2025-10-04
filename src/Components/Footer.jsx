import React from 'react'
import '../styles/Footer.css';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';

 function Footer() {
  return (
   <section className='footer py-5'>
  <Container>
    <Row>
        <Col className='col-lg-5 col-md-12 col-sm-12 col-12'>
         <div>
            <img src="/images/Logo.png" alt="" className='img-fluid' />
         </div>
         <div className='footer-detail  d-flex mt-5'>
            <div>
                <FontAwesomeIcon icon={faPhone} />
            </div>
             <div className='ms-2'>
             <span>+1 (333) 000-0000</span>
             </div>
         </div>
         <hr style={{color:"white"}} />
         <div className='footer-detail d-flex'>
            <div>
                <FontAwesomeIcon icon={faPhone} />
            </div>
             <div className='ms-2'>
             <span>+1 (333) 000-0000</span>
             </div>
         </div>
         <hr style={{color:"white"}} />
         <div className='footer-detail d-flex'>
            <div>
                <FontAwesomeIcon icon={faPhone} />
            </div>
             <div className='ms-2'>
             <span>+1 (333) 000-0000</span>
             </div>
         </div>
         
        
        </Col>
        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
         <div className='footer-detail'>
            <h3>Quick Links</h3>
            <p>Home</p>
            <p>About Us</p>
            <p>Our Services</p>
            <p>Products</p>
            <p>Testimonials</p>
         </div>
         
        
        </Col>
        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
         <div className='footer-detail'>
            <h3>Shop</h3>
            <p>Men's Watches</p>
            <p>Collections</p>
            <p>Women's Watches</p>
            <p>Collections</p>
            <p>New Arrivals</p>
         </div>
         
        
        </Col>
        <Col className='col-lg-3 col-md-12 col-sm-12 col-12'>
        <div className='mt-3'>
            <FontAwesomeIcon icon={faFacebook} className='fs-5 text-light bg-dark rounded-pill p-2' />
            <FontAwesomeIcon icon={faTwitter} className='fs-5 text-light bg-dark rounded-pill p-2 ms-2' />
            <FontAwesomeIcon icon={faLinkedin} className='fs-5 text-light bg-dark rounded-pill p-2 ms-2' />
            <FontAwesomeIcon icon={faInstagram} className='fs-5 text-light bg-dark rounded-pill p-2 ms-2' />
            
        </div>
         
        
        </Col>

    </Row>
  </Container>
    
   </section>

  )
}
export default Footer;
