import React, { useContext, useEffect, useState } from 'react'
import '../../styles/Profile.css'
import { GeneralContext } from '../../context/GeneralContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import Footer from '../../components/Footer';
 
const Profile = () => {

  const {logout} = useContext(GeneralContext);
  const navigate = useNavigate();

  const userId = localStorage.getItem('userId');
  const username = localStorage.getItem('username');
  const email = localStorage.getItem('email');

  const [orders, setOrders] = useState([]);

  useEffect(()=>{
    if (!userId) {
      navigate('/auth');
      return;
    }
    fetchOrders();
  },[])

  const fetchOrders = async () =>{
    await axios.get(`http://localhost:6001/fetch-orders`).then(
      (response)=>{
        setOrders(response.data.filter(order=> order.userId === userId).reverse());
      }
    )
  }
 
  if (!userId) {
    return null;
  }

  return ( 
    <div className="profilePage">
      
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {username?.charAt(0).toUpperCase()}
          </div>
          <h2>{username}</h2>
          <p className="profile-email">{email}</p>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-info">
              <h3>{orders.length}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{orders.filter(o => o.orderStatus === 'delivered').length}</h3>
              <p>Delivered</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-info">
              <h3>{orders.filter(o => o.orderStatus === 'In-transit' || o.orderStatus === 'order placed').length}</h3>
              <p>In Progress</p>
            </div>
          </div>
        </div>

        <div className="profile-menu">
          <button className="menu-item" onClick={() => navigate('/orders')}>
            <span className="menu-icon">📋</span>
            <span className="menu-text">My Orders</span>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item" onClick={() => navigate('/cart')}>
            <span className="menu-icon">🛒</span>
            <span className="menu-text">My Cart</span>
            <span className="menu-arrow">→</span>
          </button>
          <button className="menu-item" onClick={() => navigate('/')}>
            <span className="menu-icon">🏠</span>
            <span className="menu-text">Continue Shopping</span>
            <span className="menu-arrow">→</span>
          </button>
        </div>

        <div className="profile-actions">
          <button className='btn btn-danger btn-logout' onClick={logout}>
            <span>🚪</span> Logout
          </button>
        </div>

        <div className="recent-orders-section">
          <div className="section-header">
            <h3>Recent Orders</h3>
            <button className="view-all-btn" onClick={() => navigate('/orders')}>View All</button>
          </div>
          
          {orders.length === 0 ? (
            <div className="no-orders-message">
              <p>No orders yet. Start shopping!</p>
              <button className="btn btn-primary" onClick={() => navigate('/')}>Shop Now</button>
            </div>
          ) : (
            <div className="recent-orders-list">
              {orders.slice(0, 3).map((order)=>{
                return(
                  <div className="recent-order-item" key={order._id} onClick={() => navigate('/orders')}>
                    <img src={order.mainImg} alt={order.title} />
                    <div className="recent-order-info">
                      <h5>{order.title}</h5>
                      <p className="order-price">₹{parseInt(order.price - (order.price * order.discount)/100) * order.quantity}</p>
                      <span className={`order-badge ${order.orderStatus.toLowerCase().replace(' ', '-')}`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Profile