import "./About.css";
import img6 from "../../assets/6.svg";
const About = () => {
  return (
    <>
      <div className="about_title">
        <img src={img6} alt="" />
        <div className="about_box">
          <h2 className="about_h2">Here were the story begins</h2>
          <p className="about_p">
            is simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s, when an unknown printer took a galley of type and scrambled
            it to make a type specimen book. It has survived not only five
            centuries, but also the leap into electronic typesetting, remaining
            essentially unchanged.
          </p>
          <p className="about_text">
            is simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s, when an unknown printer took a galley of type and scrambled
            it to make a type specimen book. It has survived not only five
            centuries, but also the leap into electronic typesetting, remaining
            essentially unchanged.
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
