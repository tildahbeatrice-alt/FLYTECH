import "../styles/services.css"
import { FiFolderPlus } from "react-icons/fi";
import { GoGraph } from "react-icons/go";
import { CiCloudOn } from "react-icons/ci";
import { FaGears } from "react-icons/fa6";
export default function Services({title}){
    return(
        <section id="services">
            <div className="services-container">
                <div className="services-left">
                    <h2>{title}</h2>
                    <p>Flytech is a foreward-thinking aviation technology company
                    focused on building scalable, modern and intelligent systems
                    for the future of air travel.</p>
                    <img src="https://plus.unsplash.com/premium_photo-1678727128629-72543d1c2268?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWlyY3JhZnR8ZW58MHx8MHx8fDA%3D" alt="" />

                </div>
                <div className="services-right">
                    <div className="service-box">
                        <FiFolderPlus className="service-icons"/>
                        <h3>Flight Intelligence</h3>
                        <p> Real time monitoring and operational optimization</p>

                    </div>
                    <div className="service-box">
                        <GoGraph className="service-icons"/>
                        <h3>Predictive Analytics</h3>
                        <p> AI powered insights to improve performance and safety</p>

                    </div>
                    <div className="service-box">
                        <CiCloudOn className="service-icons"/>
                        <h3>Cloud Infrustructure</h3>
                        <p> Secure and scallable systems built for aviation companies</p>

                    </div>
                    <div className="service-box">
                        <FaGears className="service-icons"/>
                        <h3>Automation Systems</h3>
                        <p>Smart workflow automation for efficient operations</p>

                    </div>
                </div>

            </div>

        </section>
    )

}