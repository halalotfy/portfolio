import "./Projects.css";

import data from "../data/projects.json"
import { Link } from "react-router-dom";
import { useState } from "react";

function Projects() {
    const [active, setActive] = useState(0);
    return (
        <div className="section projects-shell">
            <h2>--- Our <div className="why">Best</div> Projects</h2>
            <h5>some of our recent work</h5>
            <div className="card-wrap">
                {data.map((item, index) => (
                    <Link to={`/project/${item.id}`} key={item.id}>
                        <div
                            className="card"
                            onMouseEnter={() => setActive(index)}
                        >
                            <h4>{item.num} {item.title}</h4>
                            <h6>{item.brief}</h6>
                            <button>View Project</button>
                            <div className="img-wrap">
                                <img src={item.img} alt="" />
                            </div>


                        </div>
                    </Link>

                ))}
            </div>


        </div>
    )
}

export default Projects