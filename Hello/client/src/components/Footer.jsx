import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Footer.css'

const Footer = () => {
  return (
    <div className="Footer">
      <div className="footer-body">
        
        <div className="footer-column">
          <h5>About ShopEZ</h5>
          <ul>
            <li><p>Your one-stop destination for all shopping needs. Quality products at best prices.</p></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Quick Links</h5>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/profile">Profile</Link></li>
            <li><Link to="/orders">Orders</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Categories</h5>
          <ul>
            <li><Link to="/category/electronics">Electronics</Link></li>
            <li><Link to="/category/mobiles">Mobiles</Link></li>
            <li><Link to="/category/fashion">Fashion</Link></li>
            <li><Link to="/category/grocery">Grocery</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h5>Contact & Follow</h5>
          <ul>
            <li><a href="mailto:support@shopez.com">📧 support@shopez.com</a></li>
            <li><a href="tel:+1234567890">📞 +1 (234) 567-890</a></li>
            <li><a href="#" target="_blank">📘 Facebook</a></li>
            <li><a href="#" target="_blank">▶️ YouTube</a></li>
            <li><a href="#" target="_blank">✖️ X (Twitter)</a></li>
          </ul>
        </div>

      </div>
      <div className="footer-bottom">
        <p>@ ShopEZ.com - All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer