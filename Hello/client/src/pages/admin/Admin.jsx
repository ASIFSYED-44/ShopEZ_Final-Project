import React, { useEffect, useState } from 'react'
import '../../styles/Admin.css'
import {useNavigate} from 'react-router-dom'
import axios from 'axios';

const Admin = () => {

  const navigate = useNavigate();
  const adminName = localStorage.getItem('username');

  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [banner, setBanner] = useState('');

  useEffect(()=>{
    if(localStorage.getItem('userType') === 'admin'){
      navigate('/admin')
    }
  }, [localStorage])

  useEffect(()=>{
    fetchCountData();
  }, [])

  const fetchCountData = async() =>{
    await axios.get('http://localhost:6001/fetch-users').then(
      (response)=>{
        setUserCount(response.data.length - 1);
      }
    )
    await axios.get('http://localhost:6001/fetch-products').then(
      (response)=>{
        setProductCount(response.data.length);
      }
    )
    await axios.get('http://localhost:6001/fetch-orders').then(
      (response)=>{
        setOrdersCount(response.data.length);
      }
    )
  }

  const updateBanner = async() =>{
    if(!banner){
      alert('Please enter a banner URL');
      return;
    }
    await axios.post('http://localhost:6001/update-banner', {banner}).then(
      (response)=>{
        alert("Banner updated successfully!");
        setBanner('');
      }
    )
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Admin Dashboard</h1>
            <p>Welcome back, <strong>{adminName}</strong></p>
          </div>
          <div className="header-date">
            <span className="date-icon">📅</span>
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        <div className="stats-section">
          <div className="stat-card stat-users">
            <div className="stat-header">
              <div className="stat-trend positive">↑ 12%</div>
            </div>
            <div className="stat-body">
              <h2 className="stat-number">{userCount}</h2>
              <p className="stat-label">Total Users</p>
            </div>
            <button className="stat-action" onClick={()=> navigate('/all-users')}>
              View Details →
            </button>
          </div>

          <div className="stat-card stat-products">
            <div className="stat-header">
              <div className="stat-trend positive">↑ 8%</div>
            </div>
            <div className="stat-body">
              <h2 className="stat-number">{productCount}</h2>
              <p className="stat-label">Total Products</p>
            </div>
            <button className="stat-action" onClick={()=> navigate('/all-products')}>
              View Details →
            </button>
          </div>

          <div className="stat-card stat-orders">
            <div className="stat-header">
              <div className="stat-trend positive">↑ 24%</div>
            </div>
            <div className="stat-body">
              <h2 className="stat-number">{ordersCount}</h2>
              <p className="stat-label">Total Orders</p>
            </div>
            <button className="stat-action" onClick={()=> navigate('/all-orders')}>
              View Details →
            </button>
          </div>
        </div>

        <div className="main-content">
          <div className="content-left">
            <div className="action-card">
              <div className="card-header">
                <h3>Quick Actions</h3>
              </div>
              <div className="action-buttons">
                <button className="action-btn primary" onClick={()=> navigate('/new-product')}>
                  <div className="btn-content">
                    <span className="btn-title">Add Product</span>
                    <span className="btn-subtitle">Create new product</span>
                  </div>
                </button>
                <button className="action-btn secondary" onClick={()=> navigate('/all-products')}>
                  <div className="btn-content">
                    <span className="btn-title">Manage Products</span>
                    <span className="btn-subtitle">Edit & update</span>
                  </div>
                </button>
                <button className="action-btn tertiary" onClick={()=> navigate('/all-orders')}>
                  <div className="btn-content">
                    <span className="btn-title">View Orders</span>
                    <span className="btn-subtitle">Track & manage</span>
                  </div>
                </button>
                <button className="action-btn quaternary" onClick={()=> navigate('/all-users')}>
                  <div className="btn-content">
                    <span className="btn-title">Manage Users</span>
                    <span className="btn-subtitle">View all users</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="content-right">
            <div className="banner-card">
              <div className="card-header">
                <h3>Update Banner</h3>
                <p>Change homepage banner image</p>
              </div>
              <div className="banner-form">
                <div className="input-group">
                  <label htmlFor="bannerUrl">Banner Image URL</label>
                  <input 
                    type="text" 
                    id="bannerUrl"
                    className="banner-input" 
                    placeholder="https://example.com/banner.jpg" 
                    value={banner} 
                    onChange={(e)=>setBanner(e.target.value)} 
                  />
                </div>
                <button className="update-btn" onClick={updateBanner}>
                  <span>Update Banner</span>
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Admin