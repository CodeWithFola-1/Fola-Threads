

import "./index.css";

function Header({ cartCount, onCartClick, isMenuOpen, setIsMenuOpen }) {
  return (
    <>
      <header className="header">
        <div className="logo">
          <u className='under'><a>🧵ƒт</a></u> Fola Threads
        </div>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>
        <div className="nav-right">
          <button className="cart-btn" onClick={onCartClick}>
            🛒{cartCount > 0 && <span className="cart-count" style={{display: 'flex'}}>{cartCount}</span>}
          </button>
          <button 
            className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      <nav className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <a href="#" onClick={() => setIsMenuOpen(false)}>Home</a>
        <a href="#" onClick={() => setIsMenuOpen(false)}>About</a>
        <a href="#" onClick={() => setIsMenuOpen(false)}>Products</a>
        <a href="#" onClick={() => setIsMenuOpen(false)}>Contact</a>
      </nav>
    </>
  );
}

export default Header;