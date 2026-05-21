import { servicesData } from "../data";
import "./Gallary.css";
const Gallary = () => {
  return (
    <div className="gallary_title">
      {servicesData.map((item, index) => (
        <div className="gallary_box" key={index}>
          <img className="gallary_img" src={item.img} alt="" />
          <div className="gallary_card">
            <h2 className="gallary_h2">{item.title}</h2>
            <p>{item.text}</p>

            <button className="gallary_btn">See process</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallary;
