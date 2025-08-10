import React from 'react';
import './HomePage.css';
import { Link, useNavigate } from 'react-router-dom'
import GetUserRole from '../../components/GetUserRole.js';
import logo from '../../Images/agriconnectlogo.jpg';
import logo2 from '../../Images/Circular Logo.png';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee, faContactBook, faMailBulk } from '@fortawesome/free-solid-svg-icons';

const HomePage = () => {
  const navigate = useNavigate()

  var userRole = GetUserRole(localStorage.getItem('token'))

  const linkStyle = { textDecoration: "none", color: "#333", }
  return (
    <div className="homepage">
      <header className="home-header">
        <nav className="navbar">
          {/* <div className="logo"> */}
            <img src={logo} alt="Logo" />
            <span className="website-name">FarmoDeal</span>
          {/* </div> */}
          {userRole == "admin" ? 
            <ul className="nav-links">
              <Link to={`/`} style={linkStyle}><li>Home</li></Link>
              <Link to={`/admin/products`} style={linkStyle}><li>Products</li></Link>
              <Link to={`/admin/orders`} style={linkStyle}><li>Manage Orders</li></Link>
              <Link to={`/admin/reports`} style={linkStyle}><li>Sales Reports</li></Link>
              <Link to={`/admin/users`} style={linkStyle}><li>Manage Users</li></Link>
              <Link to={`/admin/account`} style={linkStyle}><li>Account</li></Link>
            </ul> :
            <ul className="nav-links">
              <Link to={`/`} style={linkStyle}><li>Home</li></Link>
              <Link to={`/shop`} style={linkStyle}><li>Shop</li></Link>
              <Link to={`/shop/cart`} style={linkStyle}><li>Cart</li></Link>
              <Link to={`/shop/orders`} style={linkStyle}><li>Orders</li></Link>
              <Link to={`/account`} style={linkStyle}><li>Account</li></Link>
            </ul>
          }
        </nav>
      </header>

      <section id="hero" className="hero">
        <div className="hero-content">
          <img className='circle-logo' src={logo2} />
          <h1>Welcome to FarmoDeal</h1>
          <p>Seeding the Future with Technological Agriculture</p>
        </div>
      </section>

      <section id="news" className="news">
        <h2>Top Indian Agricultural Websites</h2>
        <div className="news-grid">
          <a href="https://agriwelfare.gov.in/" className="news-card" target="_blank" rel="noopener noreferrer">
            <div className="news-details">
              <img src="https://agriwelfare.gov.in/Gallery/GAL_3_22102024.jpg" alt="Article 1" className="news-image" />
              <div>
                <h3 className="news-title">DA & FW ORGANISATION</h3>
                <p className="news-description">The DA & FW is organized into 28 Divisions and has five attached offices and twenty-one subordinate offices which are spread across the country for coordination with state level agencies and implementation of Central Sector Schemes in their respective fields.</p>
              </div>
            </div>
          </a>

          <a href="http://tnagriculture.in/common_portal/Press/" className="news-card" target="_blank" rel="noopener noreferrer">
            <div className="news-details">
              <img src="http://tnagriculture.in/common_portal/assets/uploads/map_location_img/Katery-park.jpeg" alt="Article 2" className="news-image" />
              <div>
                <h3 className="news-title">Department of Agriculture - Farmers Welfare</h3>
                <p className="news-description">Agriculture continues to be the most predominant sector of the State economy, around 60 percent of the population is engaged in Agriculture and allied activities for their livelihood. The State has as an area of 130.33 Lakh ha.. with a gross cropped area of around 59.42 lakh ha.. </p>
              </div>
            </div>
          </a>

          <a href="https://agritech.tnau.ac.in/" className="news-card" target="_blank" rel="noopener noreferrer">
            <div className="news-details">
              <img src="https://agritech.tnau.ac.in/about_us/images/TNAU_new.jpg" alt="Article 3" className="news-image" />
              <div>
                <h3 className="news-title"> TNAU AGRITECH</h3>
                <p className="news-description">The Tamil Nadu Agricultural University (TNAU) came into being on June 1, 1971.However, it had its genesis from establishment of an Agricultural School at Saidapet, Chennai, Tamil Nadu, as early as 1868 and it was later relocated at Coimbatore. </p>
              </div>
            </div>
          </a>

        </div>
      </section>

      <section id="services" className="services">
        <h2>Our Services</h2>
        <div className="services-grid">

          {/* Agricultural Consulting Services */}
          <div className="service">
            <div className="service-details">
              <h3 className="service-title">Agricultural Consulting Services</h3>
              <p className="service-description">Our agricultural experts offer personalized consulting services to help you optimize farming practices and increase productivity. Whether you're looking for crop rotation advice, pest control strategies, or market insights, our team provides the knowledge and tools you need to succeed. Our services include farm management consultations, soil health assessments, and tailored solutions for your unique agricultural challenges. We are committed to helping farmers implement modern farming techniques to improve yields while maintaining environmental sustainability.</p>
            </div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9U8RUyZIppLNFcXvj9Dkrnk8GlkCTbPeqygBxG7UAmYotNYInttB9H3T0XpNlXKQwO9c&usqp=CAU" alt="Agricultural Consulting" className="service-image" />
          </div>

          {/* Sustainable Farming Practices */}
          <div className="service">
            <img src="https://images.yourstory.com/cs/5/f02aced0d86311e98e0865c1f0fe59a2/indian-farmer-1610471656527.png?mode=crop&crop=faces&ar=2%3A1&format=auto&w=1920&q=75" alt="Sustainable Farming Practices" className="service-image-left" />
            <div className="service-details">
              <h3 className="service-title">Sustainable Farming Practices</h3>
              <p className="service-description">We believe in sustainable farming that works in harmony with the environment. Our services promote methods that reduce environmental impact while increasing long-term farm productivity. Learn about organic farming, water conservation techniques, agroforestry, and the importance of biodiversity. We offer resources and training for farmers interested in shifting towards more eco-friendly practices. Together, we can protect the land, conserve natural resources, and ensure a brighter future for both farmers and the planet.</p>
            </div>
          </div>

          {/* Price Negotiation Service */}
          <div className="service">
            <div className="service-details">
              <h3 className="service-title">Price Negotiation</h3>
              <p className="service-description">At Agri-Connect, we understand that every deal is unique. That’s why we offer price negotiation as a service to ensure that you get the best possible deal when purchasing agricultural products. Whether you're buying in bulk or have specific budget constraints, our platform allows you to communicate directly with farmers to negotiate pricing. This helps ensure a fair and flexible transaction for both parties, fostering stronger relationships and ensuring that every transaction benefits both buyers and sellers.</p>
            </div>
            <img src="https://static.tildacdn.net/tild3866-6366-4361-b131-366137613136/How_To_Respond_to_a_.jpg" alt="Price Negotiation" className="service-image" />
          </div>

        </div>
</section>

      <footer className="footer">
        <div className="footer-links">
          <ul>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div id="icons">
          <FontAwesomeIcon icon={faContactBook} />
          <FontAwesomeIcon icon={faMailBulk} />
          <FontAwesomeIcon icon={faCoffee} />
        </div>
      </footer>



    </div>
  );
};

export default HomePage;
