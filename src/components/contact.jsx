import "../styles/contact.css"
import { useState } from "react"
export default function Contact(){
    const [name,setName]= useState("")
    const [email,setEmail] =useState("")
    const [message,setMessage]=useState("")
    const [submitted,setSubmitted] =useState(false) 
    const handleSubmit=(e)=>{
        e.preventDefault()//stops the page from refreshing
        console.log(name)
        console.log(email)
        console.log(message)
        setSubmitted(true)
        setName("")
        setEmail("")
        setMessage("")
    }
    return(
        <section id="contact">
            <div className="contact-container">
                <h2>Contact Us</h2>
                <p>
                    Have questions or want to work with us? Send us a message.
                </p>
                <form onSubmit={handleSubmit}  className="contact-form">
                    <div className="form-group">
                        <label> Name </label>
                        <input
                        type="text"
                        placeholder="enter your name"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        required
                        />

                    </div>
                     <div className="form-group">
                        <label> E-mail </label>
                        <input
                        type="email" 
                        placeholder="enter your email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        required
                        />

                    </div>
                     <div className="form-group">
                        <label>Message</label>
                        <textarea 
                        placeholder="enter your message" 
                        rows="5"
                        value={message}
                        onChange={(e)=>setMessage(e.target.value)}
                        ></textarea>

                    </div>
                    <button className="contact-btn" type="submit"> Send Message</button>

                </form>
                {submitted &&(
                    <p className="success-message">Message sent successfully</p>
                )}

            </div>

        </section>

    )
}