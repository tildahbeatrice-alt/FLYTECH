import "../styles/footer.css"
export default function Footer(){
    return(
        <footer className="footer">
            <div className="footer-container">
                <h3 className="footer-logo">FLYTECH</h3>
                <p className="footer-text">
                    Innovating aviation technology for a smarter future.
                </p>
                <ul className="footer-links">
                    <li>Home</li>
                    <li>Services</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
                <p>&copy; 2026 Flytech all right reserved.</p>

            </div>

        </footer>
    )
}