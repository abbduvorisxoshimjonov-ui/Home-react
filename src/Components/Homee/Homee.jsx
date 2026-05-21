import "./Homee.css";
import img4 from "../../assets/4.svg";
import img5 from "../../assets/5.svg";

const Homee = () => {
  return (
    <>
      <section className="outside_section">
        <div className="main_title">
          <img className="main_img" src={img4} alt="" />
          <div className="main_text">
            <h2 className="main_h2">Our company</h2>
            <p>
              Debuilds is a team of architects, interior design, and <br />{" "}
              contractors who help our clients not only to build <br /> their
              dream building, but also to feel comfortable <br /> after the
              building is used.
            </p>
            <p>We already handled</p>
            <div className="main_resultat">
              <h3>50+ Clients</h3>
              <h3>30+ House</h3>
              <h3>20+ Building</h3>
            </div>
            <button className="main_btn">See more</button>
          </div>
        </div>
      </section>
      <div className="main_texts">
        <h2 className="main_h2">Our services</h2>
        <p>
          Our services include building new buildings
          <br /> and renovating old buildings
        </p>
      </div>

      <div className="homee_card">
        <img className="homee_card-img" src={img5} alt="" />
        <div className="home_card-texts">
          <h3>Interior Design</h3>
          <p className="text">
            We have an interior designer for design your perfect inside house
          </p>
        </div>
        <div className="home_card-texts">
          <h3>Build from scratch</h3>
          <p className="text">
            We have an contractor for build new building from scratch
          </p>
        </div>
        <div className="home_card-texts2">
          <h3>Renovation</h3>
          <p className="text2">
            We can also renovate or rebuilds new buildings/house
          </p>
        </div>
      </div>
    </>
  );
};

export default Homee;
