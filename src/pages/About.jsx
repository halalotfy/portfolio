import "./About.css";
import step1 from "/images/step11.webp";
import step2 from "/images/step12.webp";
import step3 from "/images/step13.webp";

import Navbar from "../homeComponent/Navbar";
function About() {

    return (
        <div className="about-page">
            <Navbar></Navbar>
            <div className="about-shell">
                <h6 className="about-title"><span>Home </span>˃ About Us</h6>

                <div className="about-top">
                    <h3>A Journey from Spaces to Screens</h3>
                    <h5>medium changed .. way of thinking didn’t</h5>

                </div>

                <div className="about-bottom">
                    <div className="about-card">
                        <div className="img-wrap">
                            <img className="img1" src={step1}></img>
                        </div>

                        <h3>Roots</h3>
                        <p>It started with spaces—how they’re built, how they guide, how they feel.
                            That perspective slowly found its way into digital work. The tools changed, but the thinking didn’t.
                            Every layout is still approached like a space someone has to move through</p>
                    </div>

                    <div className="about-card">
                        <div className="img-wrap">
                            <img src={step2}></img>
                        </div>
                        <h3>Transition</h3>
                        <p>Shift into digital didn’t happen at once. It grew out of curiosity—how
                            people interact with interfaces, how something on a screen can guide
                            effortlessly. Same ideas continued. Flow, hierarchy, and movement—just
                            in a another meduim.</p>
                    </div>

                    <div className="about-card">
                        <div className="img-wrap">
                            <img src={step3}></img>
                        </div>
                        <h3>On Going</h3>
                        <p>Now focused on designing and building websites that feel simple, clear, and considered. The architectural mindset is still there—structuring layouts, reducing noise, and shaping experiences that are easy to move through and understand.</p>
                    </div>

                </div>
            </div>

        </div>
    );

}

export default About