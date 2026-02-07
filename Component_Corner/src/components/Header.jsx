import './Header.css';

function Header({ storeName, cartCount }) {
    return <div>
        <h1 className='store-name'>{storeName}</h1>
        <div className="cart-container"> 
  <span className="cart-icon">🛒</span> 
  {cartCount} 
</div>
        <nav className='nav-section'>
            <button className='nav-button'>
                <p className='nav-text'>Link to something</p>
            </button>
            <button className='nav-button'>
                <p className='nav-text'>Link to something else</p>
            </button>
        </nav>
    </div>
}

export default Header;