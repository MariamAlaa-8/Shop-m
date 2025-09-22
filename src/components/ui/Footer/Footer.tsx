import React from 'react'


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

      <div className="footer-section">
  <h2 className="logo">MyShop</h2>
  <p className="desc">Your one-stop shop for everything you need online.</p>
</div>
      
       <div className="footer-section">
  <h3>Shop by Category</h3>
  <div className="categories">
    <span className="cat">Electronics</span>
    <span className="cat">Men's Fashion</span>
    <span className="cat">Women's Fashion</span>
    <span className="cat">SuperMarket</span>
    <span className="cat"> Music</span>
    <span className="cat">Baby & Toys</span>
    <span className="cat">Home</span>
    <span className="cat">Books</span>
     <span className="cat">Beauty & Health</span>
    <span className="cat"> Mobiles</span>
  </div>
</div>

      
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@mywebsite.com</p>
          <p>Phone: +20 123 456 789</p>
          <p>Location: Cairo, Egypt</p>
        </div>
      </div>

    
      <div className="footer-bottom">
        <p>© 2025 MyWebsite. All Rights Reserved.</p>
      </div>
    </footer>
  )
}