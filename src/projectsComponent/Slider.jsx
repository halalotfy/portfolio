import { useState } from "react";
import { Link } from "react-router-dom";

import data from "../data/projects.json"

import "./Slider.css";



function Slider() {
    const [active, setActive] = useState(3);
    const [activeProject, setActiveProject] = useState(null);

    return (
        <div className="slider">

            <h6 className="slider-title"><span>Home </span>˃ Projects</h6>
            <div className="projects">
                {data.map((item, index) => (
                    <Link to={`/project/${item.id}`} key={item.id}>
                        <div
                            className={`card ${active === index ? "active" : ""}`}
                            onMouseEnter={() => setActive(index)}
                            onMouseLeave={() => setActive(null)}
                            onClick={() => setActiveProject((item.id))}
                        >
                            <h4>{item.num} {item.title}</h4>
                            <h6>{item.desc}</h6>
                            <img src={item.img} alt="" />

                        </div>
                    </Link>

                ))}


            </div>


        </div>
    );
}

export default Slider