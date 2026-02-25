import React, { useEffect, useState } from 'react'
import '../styles/Home.css'
import HomeBanner from '../images/home-banner-2.png'
import Products from '../components/Products'
import Footer from '../components/Footer'
import FlashSale from '../components/FlashSale'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Home = () => {

  const navigate = useNavigate();

  const [bannerImg, setBannerImg] = useState();

  useEffect(()=>{
    fetchBanner();
  }, [])

  const fetchBanner = async() =>{
    await axios.get('http://localhost:6001/fetch-banner').then(
      (response)=>{
        setBannerImg(response.data);
      }
    )
  }

  return (
    <div className="HomePage">
      <div className="home-banner">
        {bannerImg ?
          <img src={bannerImg} alt="Banner" />
        :
          <div className="default-banner">
            <div className="banner-content">
              <h1>Welcome to ShopEZ</h1>
              <p>Your One-Stop Shop for Online Purchases</p>
              <button className="btn btn-primary btn-lg" onClick={()=>navigate('#products-body')}>Shop Now</button>
            </div>
          </div>
        }
      </div>

      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h4>Free Shipping</h4>
          <p>On orders over $50</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h4>Secure Payment</h4>
          <p>100% secure transactions</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h4>Easy Returns</h4>
          <p>30-day return policy</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h4>Best Quality</h4>
          <p>Premium products only</p>
        </div>
      </div>

      <div className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="home-categories-container">

          <div className="home-category-card" onClick={()=>navigate('/category/Fashion')}>
            <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" alt="Fashion" />
            <h5>Fashion</h5>
          </div>

          <div className="home-category-card" onClick={()=>navigate('/category/Electronics')}>
            <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" alt="Electronics" />
            <h5>Electronics</h5>
          </div>

          <div className="home-category-card" onClick={()=>navigate('/category/mobiles')}>
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" alt="Mobiles" />
            <h5>Mobiles</h5>
          </div>

          <div className="home-category-card" onClick={()=>navigate('/category/Groceries')}>
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=400" alt="Groceries" />
            <h5>Groceries</h5>
          </div>

          <div className="home-category-card" onClick={()=>navigate('/category/Sports-Equipment')}>
            <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400" alt="Sports" />
            <h5>Sports Equipments</h5>
          </div>

        </div>
      </div>

      <div className="promo-section">
        <div className="promo-content">
          <h2>Special Offer!</h2>
          <p>Get up to 50% off on selected items</p>
          <button className="btn btn-warning btn-lg" onClick={()=>navigate('#products-body')}>View Deals</button>
        </div>
      </div>

      <div id='products-body'></div>
      <Products category = 'all'  />

      <Footer />
    </div>
  )
}

export default Home