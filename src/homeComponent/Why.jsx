import "./Why.css";
import whypic from "/images/why.PNG";
import { FiCheck } from "react-icons/fi"

function Why() {
    return (
        <div className="section why-shell">
            <div className="why-text">
                <h2>--- <div className="why">Why</div> Choose Us</h2>
                <p>we don’t just build interfaces — we create experiences that feel natural,
                    functional, and purposeful. Every detail is considered to ensure
                    the final product is both visually refined and technically solid.
                </p>
                <ul>
                    <li><FiCheck size={28} style={{ color: "var(--color-pop)" }} />Clean, modern, and user-focused design</li>
                    <li><FiCheck size={28} style={{ color: "var(--color-pop)" }} />Responsive and high-performance development</li>
                    <li><FiCheck size={28} style={{ color: "var(--color-pop)" }} />Attention to detail from idea to final product</li>
                    <li><FiCheck size={28} style={{ color: "var(--color-pop)" }} />Clear communication and reliable delivery</li>
                </ul>
            </div>

            <div className="img-wrap">
                <img src={whypic}></img>
            </div>


        </div>
    )
}

export default Why