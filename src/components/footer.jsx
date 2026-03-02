import "../styles/footer.css";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-logo">FLYTECH</h3>
        <p className="footer-text">
          Innovating aviation technology for a smarter future.
        </p>
        <ul className="footer-links">
           <li> <Link to="/">Home</Link></li>
                <li> <Link to="/about">About</Link></li>
                <li> <Link to="/services">Services</Link></li>
                <li> <Link to="/contact">Contact</Link></li>
                
        </ul>
        <p>&copy; 2026 Flytech all right reserved.</p>
      </div>
    </footer>
  );
}
