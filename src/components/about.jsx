import "../styles/about.css";
import { FaBookOpen } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
export default function About(){
    return(
        <section id="about">
            <div className="about-header">
                <h2>Who we are</h2>
                <p>Flytech is a foreward-thinking aviation technology company
                    focused on building scalable, modern and intelligent systems
                    for the future of air travel.
                </p>
            </div>
            <div className="about-cards">
                <div className="about-card">
                    <FaBookOpen  className="about-icon"/>
                    <h3>Our Mission</h3>
                    <p>
                        To modernize aviation systems and deliver innovative digital infrustructure 
                        for global air mobility
                    </p>
                </div>
                <div className="about-card">
                    <FaEye className="about-icon"/>
                    <h3>Our Vision</h3>
                    <p>
                        To modernize aviation systems and deliver innovative digital infrustructure 
                        for global air mobility
                    </p>
                </div>
                <div className="about-card">
                    <FaBars className="about-icon"/>
                    <h3>Our Values</h3>
                    <p>
                        To modernize aviation systems and deliver innovative digital infrustructure 
                        for global air mobility
                    </p>
                </div>

            </div>

        </section>
    )

}