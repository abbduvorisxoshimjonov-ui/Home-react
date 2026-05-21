import "./Services.css";
import img5 from "../../assets/5.svg";
import img7 from "../../assets/7.svg";
import img8 from "../../assets/8.svg";
import img9 from "../../assets/9.svg";
import img10 from "../../assets/10.svg";
import img11 from "../../assets/11.svg";
const Services = () => {
  return (
    <div>
      <div className="servis_title">
        <img className="servis_card-img" src={img5} alt="" />
        <div className="servis_box">
          <img src={img7} alt="" />
          <h2>Interior Design</h2>
          <p className="servis_box-p">
            We have an interior designer for design your perfect inside house
          </p>
        </div>
        <div className="servis_box">
          <img src={img8} alt="" />
          <h2>Build from scratch</h2>
          <p className="servis_box-p">
            We have an contractor for build new building from scratch
          </p>
        </div>
        <div className="servis_box">
          <img src={img9} alt="" />
          <h2>Renovation</h2>
          <p className="servis_box-text">
            We can also renovate or rebuilds new buildings/house
          </p>
        </div>
      </div>


      <img className="servis_img" src={img10} alt="" />
      <img className="servis_img2" src={img11} alt="" />
    </div>
  );
};

export default Services;
