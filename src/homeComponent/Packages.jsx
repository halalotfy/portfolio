import "./Packages.css";
import { FiCheck } from "react-icons/fi"
function Packages() {
    const sendWhatsApp = (text) => {
        const phoneNumber = "201022338873";

        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

    };

    const handlePlan = (planName) => {
        const message = `Hello, I'm interested in your ${planName} plan. Can you share more details?`;
        sendWhatsApp(message)
    }

    const handleAddon = () => {
        const message = `Hello, I'm interested in your add-ons. Can you tell me more about the available options?`;
        sendWhatsApp(message)
    }

    return (
        <div className="section packages-shell">
            <h2>--- Pick your <div className="why">Plan</div></h2>
            <p>carefully crafted packages for different levels of digital presence</p>
            <div className="packages">
                <div className="plan starter">
                    <h3>Starter</h3>
                    <p >a clean starting point for small businesses to expand online</p>
                    <button onClick={() => handlePlan("Starter")} className="btn-primary">Get Started</button>
                    <ul className="plan-features">
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> 1–3 page responsive website (Home, About, Contact)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Clean, modern UI design</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Mobile-first layout</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Basic SEO setup (titles, meta tags)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Contact form integration</li>
                    </ul>
                </div>

                <div className="plan standard">
                    <h3>Standard</h3>
                    <p >brands that are ready to grow with clarity and purpose</p>
                    <button onClick={() => handlePlan("Standard")} className="btn-primary">Get Started</button>
                    <ul className="plan-features">
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> 4–6 pages (Home, Services, Portfolio, Contact, etc.)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Custom UI/UX design </li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Reusable components</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Basic animations & micro-interactions</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Performance optimization</li>
                    </ul>
                </div>

                <div className="plan premium">
                    <h3>Premium</h3>
                    <p >a complete digital , high-performing digital product</p>
                    <button onClick={() => handlePlan("Premuim")} className="btn-primary">Get Started</button>
                    <ul className="plan-features">
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> 6–8 pages (Home, Services, Portfolio, Contact, etc.)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Custom UI/UX</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Deployment</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> API integration (forms, data, dashboards)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Post-launch support</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> CMS integration (client can edit content)</li>
                    </ul>
                </div>

                <div className="plan add-ons">
                    <h3>Add-ons</h3>
                    <p >optional add-ons to enhance your experience.</p>
                    <button onClick={handleAddon} className="btn-primary">Request Add-On</button>
                    <ul className="plan-features">
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Branding kit (colors, typography, UI system, etc.)</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Ongoing maintenance</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Website redesign</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Performance audit & optimization</li>
                        <li><FiCheck className="icon" size={22} color="var(--color-pop)"></FiCheck> Landing page for ads/conversion</li>
                    </ul>
                </div>

            </div>

        </div >
    )
}

export default Packages