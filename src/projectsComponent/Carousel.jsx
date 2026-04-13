import { useState } from "react";
import "./Carousel.css";

function Carousel({ media, projectId }) {
    const [active, setActive] = useState(0);

    const next = () => {
        setActive((prev) => (prev + 1) % media.length);
    };

    const prev = () => {
        setActive((prev) =>
            prev === 0 ? media.length - 1 : prev - 1
        );
    };

    return (
        <div className="coverflow">

            <button className="nav left" onClick={prev}>&lt;</button>

            <div className="track">
                {media.map((item, index) => {
                    const offset = index - active;

                    return (
                        <div
                            key={index}
                            className={`card ${offset === 0 ? "active" : ""} ${projectId === 2 ? "special" : ""}
                                        ${item.type === "video" ? "vid-special" : ""}`}
                            style={{
                                transform: `
                                translateX(${offset * 220}px)
                                scale(${offset === 0 ? 1.1 : 0.8})
                                `,
                                zIndex: offset === 0 ? 10 : 5,
                                opacity: Math.abs(offset) > 2 ? 0 : 1,
                            }}
                            onClick={() => setActive(index)}
                        >
                            {item.type === "image" ? (
                                <img src={item.src} />
                            ) : (
                                <video src={item.src} controls />
                            )}

                        </div>
                    );
                })}
            </div>
            <button className="nav right" onClick={next}>&gt;</button>

        </div>
    );
}

export default Carousel;