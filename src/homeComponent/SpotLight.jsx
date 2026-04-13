import { useState } from "react";

import { SiFigma, SiCanva, SiSketch, SiHtml5, SiCss, SiReact, SiShopify } from "react-icons/si";
import { TbBrandAdobeXd, TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from "react-icons/tb";
import { FaGithub } from "react-icons/fa";

import { VscCode } from "react-icons/vsc";
import "./SpotLight.css";

export default function SpotLight() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <div className="section container" onMouseMove={handleMouseMove}>
            <div
                className="spotlight"
                style={{
                    background: `radial-gradient(
            400px circle at ${position.x}px ${position.y}px,
            rgba(255,255,255,0.15),
            transparent 60%
          )`,
                }}
            />

            <div className="spot-content">

                <ul>
                    <li><SiFigma className="programs-icon" size={32} style={{ color: "#F24E1E" }} />Figma</li>
                    <li><TbBrandAdobeXd className="programs-icon" size={32} style={{ color: "#FF61F6" }} />Adobe XD</li>
                    <li><TbBrandAdobePhotoshop className="programs-icon" size={32} style={{ color: "#31A8FF" }} />Photoshop</li>
                    <li><TbBrandAdobeIllustrator className="programs-icon" size={32} style={{ color: "#FF9A00" }} />Illustrator</li>
                    <li><SiCanva className="programs-icon" size={32} style={{ color: "#00C4CC" }} />Canva</li>
                    <li><SiSketch className="programs-icon" size={32} style={{ color: "#F7B500" }} />Sketch</li>
                </ul>


                <ul>
                    <li><VscCode className="programs-icon" size={32} style={{ color: "#007ACC" }} />VS Code</li>
                    <li><SiHtml5 className="programs-icon" size={32} style={{ color: "#E34F26" }} />HTML</li>
                    <li><SiCss className="programs-icon" size={32} style={{ color: "#1572B6" }} />CSS</li>
                    <li><SiReact className="programs-icon" size={32} style={{ color: "#61DAFB" }} />React.js</li>
                    <li><FaGithub className="programs-icon" size={32} style={{ color: "white" }} />GitHub</li>
                    <li><SiShopify className="programs-icon" size={32} style={{ color: "#1572B6" }} />Shopify</li>
                </ul>

            </div>
        </div >
    );
}