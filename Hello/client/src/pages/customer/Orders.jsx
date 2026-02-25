import React, { useEffect, useState } from 'react'
import '../../styles/Orders.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer';
 
const Orders = () => {

  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const [orders, setOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');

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

  const cancelOrder = async(id) =>{
    await axios.put('http://localhost:6001/cancel-order', {id}).then(
      (response)=>{
        alert("Order cancelled!!");
        fetchOrders();
      }
    ).catch((err)=>{
      alert("Order cancellation failed!!");
    })
  }

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.orderStatus.toLowerCase() === filterStatus.toLowerCase());

  if (!userId) {
    return null;
  }
 
  return ( 
    <div className="ordersPage">
      <div className="orders-header">
        <h2>My Orders</h2>
        <div className="orders-filter-tabs">
          <button className={filterStatus === 'all' ? 'active' : ''} onClick={() => setFilterStatus('all')}>
            All Orders ({orders.length})
          </button>
          <button className={filterStatus === 'order placed' ? 'active' : ''} onClick={() => setFilterStatus('order placed')}>
            Order Placed
          </button>
          <button className={filterStatus === 'in-transit' ? 'active' : ''} onClick={() => setFilterStatus('in-transit')}>
            In Transit
          </button>
          <button className={filterStatus === 'delivered' ? 'active' : ''} onClick={() => setFilterStatus('delivered')}>
            Delivered
          </button>
          <button className={filterStatus === 'cancelled' ? 'active' : ''} onClick={() => setFilterStatus('cancelled')}>
            Cancelled
          </button>
        </div>
      </div>

      <div className="orders-container">
        {filteredOrders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h3>No orders found</h3>
            <p>Start shopping to see your orders here</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
          </div>
        ) : (
          filteredOrders.map((order)=>{
            return(
              <div className="order-card" key={order._id}>
                <div className="order-header-info">
                  <div className="order-id">Order #{order._id.slice(-8)}</div>
                  <div className={`order-status ${order.orderStatus.toLowerCase().replace(' ', '-')}`}>
                    {order.orderStatus}
                  </div>
                </div>
                
                <div className="order-content">
                  <img src={order.mainImg} alt={order.title} />
                  
                  <div className="order-details">
                    <h4>{order.title}</h4>
                    <p className="order-description">{order.description}</p>
                    
                    <div className="order-info-grid">
                      <div className="info-item">
                        <span className="info-label">Size:</span>
                        <span className="info-value">{order.size}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Quantity:</span>
                        <span className="info-value">{order.quantity}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Price:</span>
                        <span className="info-value">₹{parseInt(order.price - (order.price * order.discount)/100) * order.quantity}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Payment:</span>
                        <span className="info-value">{order.paymentMethod}</span>
                      </div>
                    </div>

                    <div className="order-shipping-info">
                      <div className="info-item">
                        <span className="info-label">📍 Address:</span>
                        <span className="info-value">{order.address}, {order.pincode}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">📅 Ordered on:</span>
                        <span className="info-value">{new Date(order.orderDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                    </div>

                    <div className="order-actions">
                      {(order.orderStatus === 'order placed' || order.orderStatus === 'In-transit') && (
                        <button className='btn btn-danger' onClick={()=> cancelOrder(order._id)}>Cancel Order</button>
                      )}
                      <button className='btn btn-outline-primary' onClick={()=> navigate(`/product/${order._id}`)}>View Product</button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      <Footer />
    </div>
  )
}

export default Orders
