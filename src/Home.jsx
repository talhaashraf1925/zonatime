import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faArrowRight, faClock, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faLock } from '@fortawesome/free-solid-svg-icons';
import { faHeadphones, faThumbsUp, faGear, faGift } from '@fortawesome/free-solid-svg-icons';
import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            <main>
                {/* Hero Section */}
                <section className='main py-5'>
                    <Container>
                        <Row className='gy-4'>
                            <Col className='col-lg-5 col-md-6 col-sm-12 col-12'>
                                <div className='main-detail'>
                                    <span className='fs-5 mt-5'>TIMELESS ELEGENCE</span>
                                    <h1 className='text-light'>DISCOVER WATCHES THAT DEFINE YOUR STYLE</h1>
                                </div>
                                <div className='main-btn mt-4 d-flex'>
                                    <button className='btn1 p-3 px-5'>SHOP NOW</button>
                                    <button className='btn2 p-3 px-5 ms-3'>LEARN MORE</button>
                                </div>
                            </Col>
                            <Col className='col-lg-7 col-md-6 col-sm-12 col-12'>
                                <div className='d-flex'>
                                    <div>
                                        <img src="/images/home1.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='mt-3 image-content'>
                                        <img src="/images/home2.jpg" alt="" className='img-fluid' />
                                        <h5 className='mt-5 ms-5 text-align-justify text-center'>
                                            Luxury Watches<br /> for Every<br /> Occasion
                                        </h5>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

                {/* About Section */}
                <section className='About py-5' style={{ backgroundColor: "#000" }}>
                    <Container>
                        <Row className="align-items-center text-center text-white">

                            {/* Left Block */}
                            <Col lg={4} md={12} className="mb-4 mb-lg-0">
                                <div className="card bg-dark border-0 text-white py-5 p-5 w-100 h-100">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <img src="/images/watch.png" alt="watch" width={30} className="mb-3" />
                                            <h5 className="mb-3">5-Year Warranty<br />on All Products</h5>
                                            <Link to="/your-path">Read More</Link>
                                        </div>
                                        <img src="/images/home3.png" alt="model" className="img-fluid" style={{ maxHeight: 140 }} />
                                    </div>
                                </div>
                            </Col>

                            {/* Center Stats */}
                            <Col lg={4} md={12} className="text-center position-relative">
                                {/* Overlapping avatars */}
                                <div className="position-relative d-inline-block mb-3">
                                    <img
                                        src="/images/home5.jpg"
                                        alt="user1"
                                        className="rounded-pill border border-dark"
                                        style={{ width: 50, height: 50, objectFit: "cover", position: "relative", zIndex: 2 }}
                                    />
                                    <img
                                        src="/images/home6.jpg"
                                        alt="user2"
                                        className="rounded-pill border border-dark"
                                        style={{
                                            width: 50,
                                            height: 50,
                                            objectFit: "cover",
                                            position: "relative",
                                            left: "-15px",
                                            zIndex: 1
                                        }}
                                    />
                                </div>

                                {/* Text */}
                                <div className='mt-3'>
                                    <h1 className='text-white fw-bold'>125 K+</h1>
                                    <span className='fs-6' style={{ color: "#808080" }}>SATISFIED<br />CUSTOMERS</span>
                                </div>

                                {/* Line with dot */}
                                <div className="d-flex justify-content-center mt-3">
                                    <div style={{ position: 'relative', height: '60px' }}>
                                        <div
                                            style={{
                                                width: '2px',
                                                height: '100%',
                                                backgroundColor: 'white',
                                                opacity: 0.5,
                                                margin: '0 auto',
                                            }}
                                        ></div>
                                        <div
                                            style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                backgroundColor: 'white',
                                                position: 'absolute',
                                                top: 0,
                                                left: '50%',
                                                transform: 'translateX(-50%)'
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </Col>

                            {/* Right Block */}
                            <Col lg={4} md={12}>
                                <div className='card'>
                                    <div className='mt-4 d-flex gap-2'>
                                        <FontAwesomeIcon icon={faYoutube} size="2x" color="white" />
                                        <span className='text-white fs-5'>How its works</span>
                                    </div>
                                    <div className='card-body'>
                                        <img src="/images/home4.png" alt="" className='img-fluid' />
                                    </div>
                                </div>
                            </Col>

                        </Row>
                    </Container>
                </section>

                {/* card-slider section  */}
                <section className='card-slider py-5'>
                    <Container>
                        <Row className='gy-4 justify-content-center'>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card py-4 px-3'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <FontAwesomeIcon icon={faClock} size="2x" color="#aaa" />
                                            </div>
                                            <div className='ms-3'>
                                                <h3>Authentic Timepieces Guaranteed</h3>
                                                <p>Ipsum pellentesque urna ac fringilla montes sit diam malesuada ipsum.</p>
                                            </div>
                                        </div>
                                        <div className='d-flex'>
                                            <div className='mt-5'>
                                                <button className='btn text-light'>Learn More</button>
                                            </div>
                                            <div className='ms-auto mt-5'>
                                                <FontAwesomeIcon icon={faArrowRight} />
                                            </div>
                                        </div>
                                    </div>

                                </div>

                            </Col>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card py-4 px-3 h-100'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <FontAwesomeIcon icon={faLock} className='mt-2 fs-5' />
                                            </div>
                                            <div className='ms-3'>
                                                <h3>Seamless Shopping Experience</h3>
                                                <p className='mt-5'>Ipsum pellentesque urna ac fringilla montes sit diam malesuada ipsum.</p>
                                            </div>
                                        </div>
                                        <div className='d-flex'>
                                            <div className='mt-5'>
                                                <button className='btn text-light'>Learn More</button>
                                            </div>
                                            <div className='ms-auto mt-5'>
                                                <FontAwesomeIcon icon={faArrowRight} />
                                            </div>
                                        </div>
                                    </div>

                                </div>

                            </Col>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card py-4 px-3 h-100'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <FontAwesomeIcon icon={faHeadphones} className='fs-5 mt-2' />
                                            </div>
                                            <div className='ms-3'>
                                                <h3>Customer-Centric Support</h3>
                                                <p className='mt-5'>Ipsum pellentesque urna ac fringilla montes sit diam malesuada ipsum.</p>
                                            </div>
                                        </div>
                                        <div className='d-flex'>
                                            <div className='mt-5'>
                                                <button className='btn text-light'>Learn More</button>
                                            </div>
                                            <div className='ms-auto mt-5'>
                                                <FontAwesomeIcon icon={faArrowRight} />
                                            </div>
                                        </div>
                                    </div>

                                </div>

                            </Col>

                        </Row>
                    </Container>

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
                <section className='client py-5'>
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

                {/* creation section  */}
                <section className='creation py-5'>
                    <Container>
                        <Row>
                            <Col className='col-lg-9 col-md-12 col-sm-12 col-12'>
                                <div>
                                    <span>Timeless Creations</span>
                                </div>
                                <div>
                                    <h1>Discover Watches That<br /> Speak Your Style</h1>
                                </div>
                            </Col>
                            <Col className='col-lg-3 col-md-12 col-sm-12 col-12'>
                                <div className='mt-5'>
                                    <button className='btn p-3 px-5'>SHOP ALL PRODUCTS</button>
                                </div>

                            </Col>
                        </Row>
                        <Row className='gy-4 justify-content-center mt-5'>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <span>Classic Chrono Black Leather</span>
                                            </div>
                                            <div className='ms-auto'>
                                                <span> $ 197.000 </span>
                                            </div>
                                        </div>
                                        <div className='mt-5 text-center'>
                                            <img src="/images/creation1.png" alt="" className='img-fluid' />
                                        </div>
                                    </div>
                                </div>
                                <div className='text-center'>
                                    <button className='btn p-3 px-5'>ADD TO CHART</button>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <span>Elegant Gold Brown Leather</span>
                                            </div>
                                            <div className='ms-auto'>
                                                <span> $ 197.000 </span>
                                            </div>
                                        </div>
                                        <div className='mt-5 text-center'>
                                            <img src="/images/creation2.png" alt="" className='img-fluid' />
                                        </div>
                                    </div>
                                </div>
                                <div className='text-center'>
                                    <button className='btn p-3 px-5'>ADD TO CHART</button>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                                <div className='card'>
                                    <div className='card-body'>
                                        <div className='d-flex'>
                                            <div>
                                                <span>Golden Chrono Mesh</span>
                                            </div>
                                            <div className='ms-auto'>
                                                <span> $ 197.000 </span>
                                            </div>
                                        </div>
                                        <div className='mt-5 text-center'>
                                            <img src="/images/creation3.png" alt="" className='img-fluid' />
                                        </div>
                                    </div>
                                </div>
                                <div className='text-center'>
                                    <button className='btn p-3 px-5'>ADD TO CHART</button>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

                {/* experience section  */}
                <section className='expeience py-5'>
                    <Container>
                        <div className='expeience-detail text-center mb-4'>
                            <span>Your Time, Our Passion</span>
                            <h1>Experience Precision and Elegance<br /> in Every Watch</h1>
                        </div>
                        <Row className='gy-4 justify-content-center'>
                            <Col className='col-lg-4 col-md-6 col-sm-12'>
                                <div className='mt-5 d-flex flex-md-row flex-column align-items-start text-center text-md-start'>
                                    <div className='mx-md-0 mx-auto'>
                                        <FontAwesomeIcon icon={faHeart} className='fs-3 mt-2 text-light' />
                                    </div>
                                    <div className='ms-md-3 mt-md-0 mt-3'>
                                        <h2 className='text-light'>TIMELESS<br /> DESIGNS</h2>
                                        <p className='text-light'>Ipsum pellentesque urna ac fringilla montes<br /> sit diam malesuada ipsum.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-6 col-sm-12'>
                                <div className='mt-5 d-flex flex-md-row flex-column align-items-start text-center text-md-start'>
                                    <div className='mx-md-0 mx-auto'>
                                        <FontAwesomeIcon icon={faThumbsUp} className='fs-3 mt-2 text-light' />
                                    </div>
                                    <div className='ms-md-3 mt-md-0 mt-3'>
                                        <h2 className='text-light'>Premium<br /> Quality</h2>
                                        <p className='text-light'>Ipsum pellentesque urna ac fringilla montes<br /> sit diam malesuada ipsum.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-6 col-sm-12'>
                                <div className='mt-5 d-flex flex-md-row flex-column align-items-start text-center text-md-start'>
                                    <div className='mx-md-0 mx-auto'>
                                        <FontAwesomeIcon icon={faGear} className='fs-3 mt-2 text-light' />
                                    </div>
                                    <div className='ms-md-3 mt-md-0 mt-3'>
                                        <h2 className='text-light'>Precision<br /> Engineering</h2>
                                        <p className='text-light'>Ipsum pellentesque urna ac fringilla montes<br /> sit diam malesuada ipsum.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-6 col-sm-12'>
                                <div className='mt-5 d-flex flex-md-row flex-column align-items-start text-center text-md-start'>
                                    <div className='mx-md-0 mx-auto'>
                                        <FontAwesomeIcon icon={faGear} className='fs-3 mt-2 text-light' />
                                    </div>
                                    <div className='ms-md-3 mt-md-0 mt-3'>
                                        <h2 className='text-light'>Innovative<br /> Technology</h2>
                                        <p className='text-light'>Ipsum pellentesque urna ac fringilla montes<br /> sit diam malesuada ipsum.</p>
                                    </div>
                                </div>
                            </Col>
                            <Col className='col-lg-4 col-md-6 col-sm-12'>
                                <div className='mt-5 d-flex flex-md-row flex-column text-center'>
                                    <div className='mx-md-0 mx-auto'>
                                        <FontAwesomeIcon icon={faGift} className='fs-3 mt-2 text-light' />
                                    </div>
                                    <div className='ms-md-3 mt-md-0 mt-3 text-center'>
                                        <h2 className='text-light'>Perfect Gift<br /> Choice</h2>
                                        <p className='text-light'>Ipsum pellentesque urna ac fringilla montes<br /> sit diam malesuada ipsum.</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

                {/* Discover section  */}
                <section className='discover py-5'>
                    <Container>
                        <div>
                            <span>Your Watch, Our Expertise</span>
                        </div>
                        <div className='row align-items-center'>
                            <div className='col-lg-8 col-md-12 col-sm-12 col-12 mb-3 mb-lg-0'>
                                <h1 className='text-center text-lg-start'>
                                    Discover the Perfect Watch<br /> Designed for You
                                </h1>
                            </div>
                            <div className='col-lg-4 col-md-12 col-sm-12 col-12 d-flex justify-content-center justify-content-lg-end'>
                                <button className='btn p-3 px-5 mt-3 mt-lg-5'>EXPLORE OUR SURVICES</button>
                            </div>
                        </div>

                        <Row className='gy-4 justify-content-center mt-5'>
                            <Col className='col-lg-6 col-md-6 col-sm-12 col-12'>
                                <div className='text-center image-content'>
                                    <div>
                                        <div className='d-detail'>
                                            <img src="/images/dis1.jpg" alt="" className='w-100' />
                                        </div>
                                        <div style={{ position: "relative", bottom: "50px", left: "20px" }}>
                                            <h5 className='text-light fw-bold'>CUSTOM WATCH</h5>
                                        </div>
                                    </div>
                                    <h4>Create Your Now</h4>
                                </div>
                            </Col>

                            <Col className='col-lg-6 col-md-6 col-sm-12 col-12'>
                                <div className='text-center image-content'>
                                    <div>
                                        <div className='d-detail'>
                                            <img src="/images/dis2.jpg" alt="" className='w-100' />
                                        </div>
                                        <div style={{ position: "relative", bottom: "50px", left: "20px" }}>
                                            <h5 className='text-light fw-bold'>WATCH REPAIRS</h5>
                                        </div>
                                    </div>
                                    <h4>GET YOUR WATCH FIXED</h4>
                                </div>
                            </Col>

                            <Col className='col-lg-6 col-md-6 col-sm-12 col-12'>
                                <div className='text-center image-content'>
                                    <div>
                                        <div className='d-detail'>
                                            <img src="/images/dis3.jpg" alt="" className='w-100' />
                                        </div>
                                        <div style={{ position: "relative", bottom: "50px", left: "20px" }}>
                                            <h5 className='text-light fw-bold'>WATCH MAINTENANCE</h5>
                                        </div>
                                    </div>
                                    <h4>BOOK A SURVICE</h4>
                                </div>
                            </Col>

                            <Col className='col-lg-6 col-md-6 col-sm-12 col-12'>
                                <div className='text-center image-content'>
                                    <div>
                                        <div className='d-detail'>
                                            <img src="/images/dis4.jpg" alt="" className='w-100' />
                                        </div>
                                        <div style={{ position: "relative", bottom: "50px", left: "20px" }}>
                                            <h5 className='text-light fw-bold'>Gift Wrapping & Packaging</h5>
                                        </div>
                                    </div>
                                    <h4>PERFECT GIFT FOR LOVED ONES</h4>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

                {/* Customer Section */}
                <section className='customer py-5'>
                    <Container>
                        <div className='text-center'>
                            <span className='text-light'>Customer Experiences</span>
                            <h1 className='text-light'>Real Feedback from Those Who<br /> Trust Us</h1>
                        </div>
                        <Row className='mt-5 gy-4'>
                            {[
                                { name: 'Sarah Johnson', title: 'Highly recommend!' },
                                { name: 'David Lee', title: 'The best collection!' },
                                { name: 'John Smith', title: 'Detail is incredible!' },
                                { name: 'Emma Brown', title: 'Packaging was beautiful!' },
                                { name: 'Robert Taylor', title: 'Absolutely loved it!' },
                                { name: 'Emma Brown', title: 'Detail is incredible!' },
                            ].map((item, index) => (
                                <Col key={index} lg={4} md={6} sm={12} className='d-flex'>
                                    <div className="card text-light w-100">
                                        <div className="card-body d-flex flex-column">
                                            <div className='d-flex align-items-center mb-3'>
                                                <h5 className='mb-0'>{item.name}</h5>
                                                <button className='ms-auto px-4 py-1 rounded-pill'>4.8 *</button>
                                            </div>
                                            <div className="card-content">
                                                <h5>{item.title}</h5>
                                                <p>
                                                    Arcu sit interdum nulla nulla est ullamcorper pulvinar malesuada.
                                                    Morbi ipsum maecenas odio dolor elit aliquet. Mi eget porttitor eu
                                                    purus tristique ut nisl nibh. Nunc tellus tempor in sed at eu.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Container>
                </section>


                {/* Explore section  */}
                <section className='explore py-5'>
                    <Container>
                        <Row className='gy-4 justify-content-center align-items-center'>
                            <Col lg={6} md={12} sm={12} xs={12}>
                                <div className='mt-3 text-center text-lg-start'>
                                    <span className="d-block mb-2">Discover Timeless Luxury</span>
                                    <h1 className='text-light'>SHOP NOW AND<br /> EMBRACE ELEGANCE</h1>
                                </div>
                                <div className='d-flex flex-column flex-md-row justify-content-center justify-content-lg-start gap-4 mt-4 text-center text-md-start'>
                                    <div>
                                        <h1 className='text-light'>12K+</h1>
                                        <p>Over 12,000 Satisfied<br /> Customers</p>
                                    </div>
                                    <div>
                                        <h1 className='text-light'>500 +</h1>
                                        <p>Over 12,000 Satisfied<br /> Customers</p>
                                    </div>
                                </div>
                                <div className='explore-btn mt-4 text-center text-lg-start'>
                                    <button className='btn p-3 px-4'>EXPLORE OUR COLLECTION</button>
                                </div>
                            </Col>
                            <Col lg={6} md={12} sm={12} xs={12}>
                                <div className="position-relative d-flex justify-content-center">
                                    <img src="/images/explore.jpg" alt="" className="img-fluid w-100 w-md-75" />
                                    {/* Overlayed Text */}
                                    <div
                                        className="text-overlay position-absolute text-center text-md-start"
                                        style={{
                                            bottom: "30px",
                                            left: "10%",
                                            right: "10%",
                                            color: "white"
                                        }}
                                    >
                                        <h2 className="blue-box mb-2">STYLE MEETS<br />FUNCTION</h2>
                                        <p className="caption-text mt-3">A TIMELESS ACCESSORY FOR<br />ANY OCCASION.</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </section>

            </main>
        </>
    );
}
