import { Link, Outlet } from "react-router-dom";
import "./HomeLayout.css";
import img1 from "../assets/1.svg";

const HomeLayout = () => {
  return (
    <div className="layout_main">
      <nav className="hero">
        <div className="nav_main">
          <img className="nav_img2" src={img1} alt="logo" />

          <div className="nav_text">
            <Link className="nav_link" to="/">
              Home
            </Link>

            <Link className="nav_link" to="/about">
              About
            </Link>

            <Link className="nav_link" to="/services">
              Services
            </Link>

            <Link className="nav_link" to="/gallary">
              Gallary
            </Link>

            <Link className="nav_link" to="/contact">
              Contact
            </Link>
          </div>
        </div>
        <h1 className="nav_h1">
          We build your dream house well and professionally
        </h1>
      </nav>
      <Outlet />
      <footer>
        <div className="fot_title">
          <div className="fot_box1">
            <img className="fot_img" src={img1} alt="" />
            <h4>
              Lizenzo street number 12 <br /> Jakarta, Indonesia
            </h4>
            <button className="fot_btn">Get directions</button>
          </div>
          <div className="fot_text1">
            <h3>Menu</h3>
            <div className="card_text">
              <p>Home</p>
              <p>About</p>
              <p>Gallery</p>
              <p>Service</p>
            </div>
          </div>
          <div className="fot_text1">
            <h3>Contact</h3>
            <div className="card_text">
              <p>E-mail</p>
              <p>Mobile</p>
              <p>Whatsapp</p>
              <p>Fax</p>
            </div>
          </div>
          <div className="fot_text1">
            <h3>Career</h3>
            <div className="card_text">
              <p>Job</p>
              <p>Part-time</p>
              <p>Internship</p>
              <p>Service</p>
            </div>
          </div>
          <div className="fot_text1">
            <h3>Business</h3>
            <div className="card_text">
              <p>Affiliate</p>
              <p>Collaboration</p>
              <p>Investment</p>
              <p>People</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomeLayout;
