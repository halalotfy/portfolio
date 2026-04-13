import "./Steps.css";

function Steps() {
    return (
        <div className="section steps-shell">
            <div className="top-wrap">
                <h2>--- <div className="why">Work</div> Process</h2>
            </div>

            <div className="bottom-wrap">
                <div className="left-wrap">
                    <h4 className="title"><span>01.</span>Research</h4>
                </div>
                <div className="middle-wrap">
                    <span className="dot"></span>
                    <span className="line"></span>
                </div>

                <div className="right-wrap">
                    <p className="desc">Starting by understanding the client's goals, target audience, and brand identity.
                        Then defining the website structure, user flow, and technical requirements to ensure a solid foundation before writing any code.</p>
                </div>
            </div>

            <div className="bottom-wrap">
                <div className="left-wrap">
                    <h4 className="title"><span>02.</span>Design</h4>
                </div>

                <div className="middle-wrap">
                    <span className="dot"></span>
                    <span className="line"></span>
                </div>

                <div className="right-wrap">
                    <p className="desc">Designing clean, responsive layouts and transforming them into functional websites using (HTML, CSS, JavaScript, React).
                        Every section is optimized for performance, usability, and  compatibility.</p>
                </div>
            </div>

            <div className="bottom-wrap">
                <div className="left-wrap">
                    <h4 className="title"><span>03.</span>Testing & Launch</h4>
                </div>

                <div className="middle-wrap">
                    <span className="dot"></span>
                    <span className="line"></span>
                </div>

                <div className="right-wrap">
                    <p className="desc">Testing the website across devices and browsers, fixing bugs, optimizing speed, and ensuring SEO basics are applied.
                        Once everything is polished and approved, the site goes live smoothly and securely.</p>
                </div>
            </div>

        </div>
    )
}

export default Steps