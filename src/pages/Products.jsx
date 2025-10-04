import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Badge from 'react-bootstrap/Badge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faThumbsUp, faGear, faGift } from '@fortawesome/free-solid-svg-icons';



function Products() {
    return (
        <>
            <section className='about py-5 text-center'>
                <hr className='text-light' />
                <div>
                    <span className='text-light'>HOME  / <span style={{ color: "#988A6B" }}> PRODUCTS</span></span>
                </div>
                <hr className='text-light' />
            </section>

            {/* top picks section start  */}
            {/* creation section  */}
            <section className='creation py-5' style={{ background: "#0D0D0D" }}>
                <Container>
                    <div className='text-center'>
                        <span style={{ color: "#7F6D3E" }}>TOP PICKS FOR YOU</span>
                        <h1 style={{ fontSize: "50px", color: "white" }} className='mt-3'>
                            CURATED FAVORITES TO<br />MATCH YOUR STYLE
                        </h1>
                    </div>

                    <Row className='gy-4 justify-content-center mt-5'>
                        {/* Card 1 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                ECLIPSE<br />CHRONOGRAPH
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                TOP PICK
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product-1.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>CHRONOGRAPH</div>
                                            <div>SAPPHIRE CRYSTAL</div>
                                            <div>WATER RESISTANT</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
                            </div>
                        </Col>

                        {/* Card 2 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                HERITAGE<br />ELEGANCE
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                NEW ARRIVAL
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product2.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>VINTAGE STYLE</div>
                                            <div>LEATHER STRAP</div>
                                            <div>CLASSIC DIAL</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
                            </div>
                        </Col>

                        {/* Card 3 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                ROSEWOOD<br />CHIC
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                ECO-FRIENDLY
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product3.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>ROSE GOLD</div>
                                            <div>WOODEN DIAL</div>
                                            <div>UNIQUE DESIGN</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
                            </div>
                        </Col>

                        {/* Card 4 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                ROSEWOOD<br />CHIC
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                ECO-FRIENDLY
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product-4.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>ROSE GOLD</div>
                                            <div>WOODEN DIAL</div>
                                            <div>UNIQUE DESIGN</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
                            </div>
                        </Col>

                        {/* Card 5 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                ROSEWOOD<br />CHIC
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                ECO-FRIENDLY
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product5.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>ROSE GOLD</div>
                                            <div>WOODEN DIAL</div>
                                            <div>UNIQUE DESIGN</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
                            </div>
                        </Col>

                        {/* Card 6 */}
                        <Col className='col-lg-4 col-md-12 col-sm-12 col-12'>
                            <div className='card' style={{ background: "#181818", border: "none", color: "white" }}>
                                <div className='card-body'>
                                    <div className='d-flex align-items-start'>
                                        <div>
                                            <span style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                                ROSEWOOD<br />CHIC
                                            </span>
                                        </div>
                                        <div className='ms-auto'>
                                            <Badge
                                                bg="secondary"
                                                className="text-light rounded-pill"
                                                style={{
                                                    fontSize: "10px",
                                                    padding: "6px 12px"
                                                }}
                                            >
                                                ECO-FRIENDLY
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className='mt-5 text-center'>
                                        <img src="/images/product6.png" alt="" className='img-fluid' />
                                    </div>
                                    <div className='d-flex justify-content-between mt-4' style={{ fontSize: "12px", fontFamily: "monospace", textTransform: "uppercase" }}>
                                        <div>
                                            <div>ROSE GOLD</div>
                                            <div>WOODEN DIAL</div>
                                            <div>UNIQUE DESIGN</div>
                                        </div>
                                        <div className='text-end'>
                                            <div style={{ color: "#A39B87" }}>★</div>
                                            <div>4.9</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='text-center'>
                                <button className='btn btn-outline-light px-5 py-2 mt-3' style={{ letterSpacing: "1px" }}>SHOP NOW</button>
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

            {/* creation section  */}
            <section className='creation py-5' style={{ background: "#0D0D0D" }}>
                <Container>
                    <div className='text-center'>
                        <span>Timeless Creations</span>
                        <h1 className='text-light'>Discover Watches That<br /> Speak Your Style</h1>
                    </div>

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

            {/* Exclusive section  */}
            <section className='exclusive py-5' style={{ background: "#0D0D0D" }}>
                <Container>
                    <Row>
                        <Col className='col-lg-6 col-md-12 col-sm-12 col-12'>
                            <span>EXCLUSIVE PRICING PLANS</span>
                            <h1 className='text-light'>FIND THE PERFECT WATCH TO SUIT YOUR STYLE AND BUDGET</h1>
                            <div className='d-flex gap-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} className='bg-black text-secondary p-2 rounded-pill' />
                                </div>
                                <div>
                                    <h4 className='text-light'>WIDE RANGE OF PREMIUM WATCHES</h4>
                                </div>
                            </div>

                            <div className='d-flex gap-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} className='bg-black text-secondary p-2 rounded-pill' />
                                </div>
                                <div>
                                    <h4 className='text-light'>WIDE RANGE OF PREMIUM WATCHES</h4>
                                </div>
                            </div>

                            <div className='d-flex gap-2'>
                                <div>
                                    <FontAwesomeIcon icon={faCheck} className='bg-black text-secondary p-2 rounded-pill' />
                                </div>
                                <div>
                                    <h4 className='text-light'>WIDE RANGE OF PREMIUM WATCHES</h4>
                                </div>
                            </div>

                        </Col>
                    </Row>
                </Container>

            </section>

        </>
    )
}
export default Products;
