import ProfilePic from "/images/pronew.webp";
import "./Hero.css";
export default function Hero() {
    return (
        <div className="section hero-shell">
            <div className="hero-text">
                <h4>---Hey! This is <span>Hala ElSayed</span> 👋🏼</h4>
                <h1>Interactive Website Developer</h1>
                <div className="hashtags">
                    <h6 className="text-secondary">#UI/UX Design</h6>
                    <h6 className="text-secondary">#Development</h6>
                    <h6 className="text-secondary">#Web Design</h6>
                </div>
                <h6>building modern, responsive websites that help business grow online.</h6>
                <a
                    href="http://wa.me/201022338873"
                    target="_blank"
                >Let's Talk →</a>
            </div>

            <div className="hero-image">
                <div className="img-wrap">
                    <div className="frame">
                        <div className="profile-wrap">
                            <img src={ProfilePic}></img>
                        </div>

                    </div>

                    <div className="hero-icon">&lt;/&gt;</div>
                </div>
            </div>



        </div>
    );
}