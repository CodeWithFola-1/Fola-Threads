import "./index.css";
import SocialBar from "./SocialBar.jsx"; 

function Footer() {
  return (
    <>
      <hr className="hr" />
      <u>
        <h1 className="title">🧵Fola Threads™</h1>
      </u>
      <h3 className="sub">Elevate Your Style, Discover The Threads</h3>

      <div className="every">
        <div>
          <ul className="ul">
            <li className="footheads">Shop</li>
            <br />
            <li><a href="#">All Products</a></li>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">On sale</a></li>
          </ul>
        </div>

        <div>
          <ul className="ul">
            <li className="footheads">Company</li>
            <br />
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <ul className="ul">
            <li className="footheads">Connect</li>
            <br />
            <SocialBar /> {}
          </ul>
        </div>

        <div className="newsletter">
          <h4 className="footheads">Follow us on social media</h4>
          <div className="input-wrapper">
            <input
              type="email"
              placeholder="Enter your email"
              className="email-input"
            />
            <button className="subscribe-btn">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <hr className="hr" />
      <footer>
        <h2>&copy; {new Date().getFullYear()} ƒola-Threads. All rights reserved.</h2>
      </footer>
    </>
  );
}

export default Footer;