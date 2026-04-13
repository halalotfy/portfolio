import Navbar from "../homeComponent/Navbar";
import Hero from "../homeComponent/Hero";
import SpotLight from "../homeComponent/SpotLight";
import Projects from "../homeComponent/Projects";
import Steps from "../homeComponent/Steps";
import Packages from "../homeComponent/Packages";
import Contact from "../homeComponent/Contact";

import { useLocation } from "react-router-dom";
import { useEffect } from "react";

function Home() {

    const location = useLocation();
    useEffect(() => {
        if (location.hash === "#contact") {
            const el = document.getElementById("contact");
            el?.scrollIntoView({ behavior: "smooth" });
        }
    }, [location]);


    return (
        <div className='home-shell'>
            <Navbar></Navbar>
            <Hero></Hero>
            <SpotLight></SpotLight>
            <Projects></Projects>
            <Steps></Steps>
            <Packages></Packages>
            <div id="contact">
                <Contact></Contact>
            </div>

        </div >

    )
}

export default Home