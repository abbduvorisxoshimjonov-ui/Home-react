import "./Contact.css";
import img18 from "../../assets/18.svg";
import { useState } from "react";
import { sendToTelegram } from "../../utils/sendToTelegram";
const Contact = () => {

   const [form, setForm]=useState({
    name:"",
    email:"",
    message:""
   })

  const handleSubmit=async (e)=> {
     e.preventDefault();

     const message=`New message \nName: ${form.name} \nEmail:${form.email} \nMessage:${form.message}`
     await sendToTelegram(message)
  }

  const handleChange=(e)=> {
    setForm({
      ...form,
      [e.target.name]:e.target.value
    })
  }
  return (
    <div className="contact_title">
      <img className="contact_img" src={img18} alt="" />
      <div className="contact_card">
        <h2 className="contact_h2">Let’s talk about anything you need</h2>
        <form className="contact_main" onSubmit={handleSubmit}>
          <div className="contact_box">
            <input
              className="contact_box-inp"
              type="text"
              placeholder="Your name/company name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              className="contact_box-inp2"
              type="text"
              placeholder="Phone/E-mail"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="contact_box2">
            <textarea
             className="contact_box2-inp"
              type="text" placeholder="Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              />
            <button type="submit" className="contact_btn">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
