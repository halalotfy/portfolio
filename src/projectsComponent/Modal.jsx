import "./Modal.css";
import Carousel from "./Carousel";
import data from "../data/projects.json"

import { useParams } from "react-router-dom";
function Modal() {
    const { id } = useParams();
    const project = data.find((item) => item.id === Number(id))

    if (!project) return <p>Project not found</p>

    return (
        <div className="modal">
            <div className="project-list">

                <h6 className="project-title">
                    <span>Home › Projects</span> › {project.title}
                </h6>

                <h2>{project.title}</h2>
                <p>{project.desc}<br></br>{project.brief}</p>

                <Carousel
                    media={project.media}
                    projectId={project.id}
                ></Carousel>

            </div>
        </div>
    );
}

export default Modal;