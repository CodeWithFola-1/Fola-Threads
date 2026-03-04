

import Twitter from "./assets/twitter.svg";

function SocialBar() {
  return (
    <div className="social-bar-container">
    <div className="social-bar">
      <a
        href="https://www.twitter.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={Twitter} alt="Twitter" className="social-icon" />
      </a>
    </div>

  <div className="social-bar">
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="https://img.icons8.com/3d-fluency/94/instagram-logo.png" alt="Instagram" className="social-icon" />
      </a>
    </div>

     <div className="social-bar">
      <a
        href="https://www.facebook.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="https://img.icons8.com/3d-fluency/94/facebook-logo.png" alt="Facebook" className="social-icon" />
      </a>
    </div>

     </div>


  );
}

export default SocialBar;