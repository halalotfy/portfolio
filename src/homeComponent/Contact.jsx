import "./Contact.css";
import Avatar from "/images/avatar.webp";
import { useState, useRef } from "react";

function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const sendWhatsApp = () => {
        const phoneNumber = "201022338873";

        const text = `
            Hello, my name is ${form.name}
            Email: ${form.email}
            Phone: ${form.phone}

            Project:
            ${form.message}
  `;

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

        setForm({
            name: "",
            email: "",
            phone: "",
            message: ""
        })
    };

    return (
        <section className="section contact-section">

            <div className="contact-content">
                <div className="left">
                    <div className="img-wrap">
                        <img src={Avatar}></img>
                    </div>

                    <h1>Got a project ?</h1>
                    <p>Let's talk about your idea and bring it to life</p>

                </div>

                <div className="form-card">
                    <h3>Let's Talk</h3>
                    <form className="form">
                        <input name="name" onChange={handleChange} type="text" placeholder="Name" />
                        <input name="email" onChange={handleChange} type="email" placeholder="Email" />
                        <input name="phone" onChange={handleChange} type="email" placeholder="Phone" />
                        <textarea name="message" onChange={handleChange} placeholder="Tell me about your project..." />
                    </form>
                    <button onClick={sendWhatsApp}>Send Message</button>
                </div>

            </div>

            <footer className="footer">
                <p>© 2026 HStudio — All rights reserved</p>
            </footer>
        </section>
    )
}

export default Contact