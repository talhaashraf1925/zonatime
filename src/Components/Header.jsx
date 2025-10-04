import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";
import { Dropdown } from 'react-bootstrap';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Header() {
    const styles = {
        navbar: {
            backgroundColor: "#0d0d0d",
            padding: "15px 0",
        },
        navLink: {
            color: "#fff",
            padding: "0.5rem 1rem",
            textDecoration: "none",
            fontWeight: "500",
            textTransform: "uppercase",
            fontSize: "14px",
        },
        logo: {
            maxHeight: "50px",
            border: "1px solid white",
            padding: "4px",
        },
        button: {
            backgroundColor: "#1a1a1a",
            color: "#fff",
            border: "none",
            padding: "12px 30px",
            fontWeight: "600",
            fontSize: "13px",
            letterSpacing: "1px",
        },
        phoneButton: {
            backgroundColor: "#a9996e",
            border: "none",
            marginLeft: "1rem",
            width: "50px",
            height: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
        },
        dropdownToggle: {
            backgroundColor: "transparent",
            border: "none",
            color: "#fff",
            padding: "0.5rem 1rem",
            fontWeight: "500",
            textTransform: "uppercase",
            fontSize: "14px",
        }
    };

    return (
        <nav className="navbar navbar-expand-lg" style={styles.navbar}>
            <div className="container d-flex justify-content-between align-items-center">
                <Link className="navbar-brand" to="/">
                    <img src="/images/logo.png" alt="Logo" style={styles.logo} />
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex align-items-center gap-3">
                        <li className="nav-item">
                            <Link to="/" className="nav-link" style={{ color: "#986A2E" }}>Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/about" className="nav-link" style={styles.navLink}>About</Link>
                        </li>
                        <li className="nav-item">
                            <Dropdown>
                                <Dropdown.Toggle id="dropdown-basic" style={styles.dropdownToggle}>
                                    Products
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item as={Link} to="/products">Product List</Dropdown.Item>
                                    <Dropdown.Item as={Link} to="/category/skincare">Skincare</Dropdown.Item>
                                    <Dropdown.Divider />
                                    <Dropdown.Item as={Link} to="/offers">Special Offers</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </li>
                        <li className="nav-item">
                            <Link to="/pages" className="nav-link" style={styles.navLink}>Pages</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contact" className="nav-link" style={styles.navLink}>Contact Us</Link>
                        </li>
                    </ul>
                    <div className="d-flex align-items-center">
                        <button style={styles.button}>GET STARTED</button>
                        <button style={styles.phoneButton}>
                            <FontAwesomeIcon icon={faPhone} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header;
