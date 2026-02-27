import "../styles/contact.css"
export default function Contact(){
    return(
        <section id="contact">
            <div className="contact-container">
                <h2>Contact Us</h2>
                <p>
                    Have questions or want to work with us? Send us a message.
                </p>
                <form className="contact-form">
                    <div className="form-group">
                        <label> Name </label>
                        <input type="text" placeholder="enter your name" />

                    </div>
                     <div className="form-group">
                        <label> E-mail </label>
                        <input type="email" placeholder="enter your email" />

                    </div>
                     <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="enter your message" rows="5"></textarea>

                    </div>
                    <button className="contact-btn" type="submit"> Send Message</button>

                </form>

            </div>

        </section>

    )
}