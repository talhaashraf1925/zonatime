import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { faFacebook, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';


function About() {
    return (
        <>
            <section className='about py-5 text-center'>
                <hr className='text-light' />
                <div>
                    <span className='text-light'>HOME  / <span style={{ color: "#988A6B" }}> ABOUT</span></span>
                </div>
                <hr className='text-light' />
            </section>

            {/* precission section  */}
            <section className='precision py-5'>
                <Container>
                    <Row className='gy-4 justify-content-center'>
                        {/* Left Section - Image */}
                        <Col className='col-lg-6 col-md-12 col-sm-12 col-12'>
                            <div className="image-container">
                                <img
                                    src="/images/precision.jpg"
                                    alt="Watch"
                                />
                                <div className="image-overlay">
                                    <h2 className="fs-1 fw-light">PRECISION IN EVERY</h2>
                                    <h2 className="fs-1 fw-light">DETAIL</h2>
                                    <p className="mt-3 fs-5">A LEGACY OF EXCELLENCE</p>
                                </div>
                            </div>
                        </Col>
                        {/* Right Section - Text and Progress */}
                        <Col className='col-lg-6 col-md-12 col-sm-12 col-12'>
                            <div className="right-section">
                                <p className="text-uppercase text-muted small mb-2">
                                    DISCOVER THE ZONATIME DIFFERENCE
                                </p>
                                <h1 className="display-5 fw-semibold mb-4">
                                    PRECISION, STYLE,<br />
                                    AND UNMATCHED<br />
                                    SERVICE
                                </h1>
                                <div className="mb-4">
                                    <div className="d-flex justify-content-between mb-1">
                                        <span>Customer Satisfaction</span>
                                        <span>98%</span>
                                    </div>
                                    <div className="progress-bg">
                                        <div className="progress-bar" style={{ width: '98%' }}></div>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="d-flex justify-content-between mb-1">
                                        <span>Timely Deliveries</span>
                                        <span>95%</span>
                                    </div>
                                    <div className="progress-bg">
                                        <div className="progress-bar" style={{ width: '95%' }}></div>
                                    </div>
                                </div>

                                <button className="btn mt-4 px-4 py-3">
                                    LEARN MORE ABOUT US
                                </button>

                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* client section  */}
            <section className='client py-5' style={{ background: "#0D0D0D" }}>
                <Container>
                    <Row className='gy-4 text-center'>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-1.png" alt="" className='img-fluid' />
                            </div>
                        </Col>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-2.png" alt="" className='img-fluid' />
                            </div>

                        </Col>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-3.png" alt="" className='img-fluid' />
                            </div>
                        </Col>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-4.png" alt="" className='img-fluid' />
                            </div>
                        </Col>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-5.png" alt="" className='img-fluid' />
                            </div>

                        </Col>
                        <Col className='col-lg-2 col-md-12 col-sm-12 col-12'>
                            <div className='mt-3'>
                                <img src="/images/Logo-Client-2.png" alt="" className='img-fluid' />
                            </div>

                        </Col>
                    </Row>
                </Container>

            </section>

            {/* Explore section  */}
            <section className='explore py-5' style={{ background: "#0D0D0D" }}>
                <Container fluid>
                    <Row className='gx-0'>
                        {/* Left Section */}
                        <Col lg={6} className='text-white p-5'>
                            <span className="text-uppercase text-muted small">Core Values</span>
                            <h1 className='display-5 fw-bold mt-2'>
                                GUIDING PRINCIPLES<br />BEHIND EVERY TICK<br />OF TIME
                            </h1>

                            {/* Values Section */}
                            <div className='mt-5'>
                                <div className='d-flex align-items-start gap-3 mb-4'>
                                    <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                                        <FontAwesomeIcon icon={faCheck} className="text-white" />
                                    </div>
                                    <div>
                                        <h6 className='text-white fw-bold mb-1'>PRECISION CRAFTSMANSHIP</h6>
                                        <p className='text-muted mb-0' style={{ fontSize: '14px' }}>
                                            Ultricies ac tortor tellus ut arcu fusce nam tortor. Ornare sed lorem lorem mauris imperdiet diam magna et.
                                        </p>
                                    </div>
                                </div>

                                <div className='d-flex align-items-start gap-3 mb-4'>
                                    <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                                        <FontAwesomeIcon icon={faCheck} className="text-white" />
                                    </div>
                                    <div>
                                        <h6 className='text-white fw-bold mb-1'>INNOVATION DRIVEN</h6>
                                        <p className='text-muted mb-0' style={{ fontSize: '14px' }}>
                                            Ultricies ac tortor tellus ut arcu fusce nam tortor. Ornare sed lorem lorem mauris imperdiet diam magna et.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Button */}
                            <div className='mt-4'>
                                <button className='btn btn-light px-4 py-3 text-uppercase' style={{ fontSize: "12px", letterSpacing: "1px" }}>
                                    DISCOVER OUR VALUES
                                </button>
                            </div>
                        </Col>

                        {/* Right Section with Image & Overlay Text */}
                        <Col lg={6} className='position-relative'>
                            <img src="/images/about1.jpg" alt="" className="img-fluid w-100 h-100 object-fit-cover" />

                            <div className="position-absolute text-white" style={{ bottom: '30px', left: '40px', right: '40px' }}>
                                <h2 className='fw-light' style={{ fontSize: '2.5rem' }}>ELEGANCE THAT<br />LASTS</h2>
                                <p className='mt-3' style={{ fontSize: '14px' }}>SOPHISTICATED DESIGNS MADE<br />FOR EVERY GENERATION.</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* vision section  */}
            <section className='vision py-5' style={{ background: "#181818", color: "white" }}>
                <Container>
                    <div className='text-center'>
                        <span>OUR VISION</span>
                        <h1 className='mt-5'>TO BECOME THE LEADING PROVIDER OF TIMELESS THAT COMBINE PRECISION AND ELEGANCE, DELIVERING
                            UNMATCHED QUALITY TO EVERY GENERATION.</h1>
                    </div>
                    <div className='text-center mt-5'>
                        <img src="/images/vision1.jpg" alt="" className='img-fluid rounded-pill' />
                        <img src="/images/vision2.jpg" alt="" className='img-fluid rounded-pill ms-3' />
                        <img src="/images/vision3.jpg" alt="" className='img-fluid rounded-pill ms-3' />
                    </div>
                </Container>

            </section>

            {/* our experts section  */}
            <section className='our-experts py-5' style={{ background: "#0D0D0D", color: "white" }}>
                <Container>
                    <div className='d-flex'>
                        <div>
                            <span>MEET OUR EXPERTS</span>
                            <h1>THE DEDICATED MINDS<br></br> BEHIND ZONETIME</h1>
                        </div>
                        <div className='ms-auto mt-5'>
                            <button className='btn p-3 px-5'>MEET THE TEAM</button>
                        </div>
                    </div>
                    <Row className='gy-4 justify-content-center mt-5'>
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818" }}>
                                <div className='card-body'>
                                    <img src="/images/experts1.png" alt="" className='img-fluid w-100' />

                                </div>

                            </div>
                            <div style={{ position: "relative", bottom: "40px" }} className='text-center'>
                                <FontAwesomeIcon icon={faFacebook} className='bg-secondary text-light rounded-pill p-2' />
                                <FontAwesomeIcon icon={faTwitter} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faLinkedin} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faInstagram} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                            </div>
                            <div className='text-center'>
                                <h1>John Davis</h1>
                                <span>Founder & CEO</span>
                            </div>

                        </Col>
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818" }}>
                                <div className='card-body'>
                                    <img src="/images/expert2.png" alt="" className='img-fluid w-100' />

                                </div>

                            </div>
                            <div style={{ position: "relative", bottom: "40px" }} className='text-center'>
                                <FontAwesomeIcon icon={faFacebook} className='bg-secondary text-light rounded-pill p-2' />
                                <FontAwesomeIcon icon={faTwitter} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faLinkedin} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faInstagram} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                            </div>
                            <div className='text-center'>
                                <h1>AMELIA ROBerts</h1>
                                <span>Head of Design</span>
                            </div>

                        </Col>
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818" }}>
                                <div className='card-body'>
                                    <img src="/images/expert3.png" alt="" className='img-fluid w-100' />

                                </div>

                            </div>
                            <div style={{ position: "relative", bottom: "40px" }} className='text-center'>
                                <FontAwesomeIcon icon={faFacebook} className='bg-secondary text-light rounded-pill p-2' />
                                <FontAwesomeIcon icon={faTwitter} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faLinkedin} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                                <FontAwesomeIcon icon={faInstagram} className='bg-secondary text-light rounded-pill p-2 ms-2' />
                            </div>
                            <div className='text-center'>
                                <h1>Michael Brown</h1>
                                <span>Lead Watchmaker</span>
                            </div>

                        </Col>
                    </Row>
                </Container>

            </section>

            {/* passion section start  */}
            <section className="passion">
                <div className="map-section">
                    <div className="heading-with-line">
                        <div className="line-decorator">
                            <span className="dot"></span>
                            <span className="line"></span>
                        </div>
                        <div className="heading">
                            <p className="subtext">YOUR TIME, OUR PASSION</p>
                            <h1>
                                EXPERIENCE LUXURY AND PRECISION<br />UP CLOSE
                            </h1>
                        </div>
                    </div>

                    <div className="maps-container">
                        <iframe
                            title="Location 1"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19804.157254119524!2d-0.13574225284006417!3d51.509865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b333c60f4eb%3A0x6f5a0f14949f97b3!2sLondon!5e0!3m2!1sen!2suk!4v1715070132580"
                            loading="lazy"
                            allowFullScreen
                        ></iframe>

                        <iframe
                            title="Location 2"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19804.157254119524!2d-0.13574225284006417!3d51.509865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761b333c60f4eb%3A0x6f5a0f14949f97b3!2sLondon!5e0!3m2!1sen!2suk!4v1715070132580"
                            loading="lazy"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* join our family  */}
            <section className='our-family py-5'>
                <Container>
                    <div className='text-center text-md-center'>
                        <span>JOIN OUR FAMILY</span>
                        <h1 className='text-light'>BUILD YOUR CAREER WITH PASSION AND PRECISION.</h1>
                        <p>Nec placerat vitae orci eget enim diam neque sit. Morbi duis consequat ac in. Purus et sagittis feugiat bibendum et eleifend dictum. Semper pellentesque vel viverra convallis maecenas fringilla metus neque.</p>
                    </div>
                    <hr className='mt-5' />
                    <Row className='gy-4 justify-content-center'>
                        <Col lg={3} md={6} sm={12} xs={12}>
                            <div className='d-flex flex-column flex-md-row align-items-center gap-2 mt-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} style={{ background: "#181818" }} className='p-1 rounded-pill' />
                                </div>
                                <div className='text-light text-center text-md-start'>
                                    <h5>COMPETITIVE SALARY</h5>
                                </div>
                            </div>
                        </Col>
                        <Col lg={3} md={6} sm={12} xs={12}>
                            <div className='d-flex flex-column flex-md-row align-items-center gap-2 mt-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} style={{ background: "#181818" }} className='p-1 rounded-pill' />
                                </div>
                                <div className='text-light text-center text-md-start'>
                                    <h5>CAREER GROWTH</h5>
                                </div>
                            </div>
                        </Col>
                        <Col lg={3} md={6} sm={12} xs={12}>
                            <div className='d-flex flex-column flex-md-row align-items-center gap-2 mt-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} style={{ background: "#181818" }} className='p-1 rounded-pill' />
                                </div>
                                <div className='text-light text-center text-md-start'>
                                    <h5>WORK-LIFE BALANCE</h5>
                                </div>
                            </div>
                        </Col>
                        <Col lg={3} md={6} sm={12} xs={12}>
                            <div className='d-flex flex-column flex-md-row align-items-center gap-2 mt-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} style={{ background: "#181818" }} className='p-1 rounded-pill' />
                                </div>
                                <div className='text-light text-center text-md-start'>
                                    <h5>EXCLUSIVE DISCOUNTS</h5>
                                </div>
                            </div>
                        </Col>
                        <hr className='mt-5' />
                    </Row>
                    <div className='text-center'>
                        <button className='btn p-2 px-4 w-100 w-md-auto'>JOIN OUR FAMILY NOW</button>
                    </div>
                </Container>
            </section>


        </>
    );
}

export default About;
