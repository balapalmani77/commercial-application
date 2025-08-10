import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminOrderListing.css';

const AdminOrderListing = () => {
  const [pendingOrders, setPendingOrders] = useState([]);
  const [confirmedOrders, setConfirmedOrders] = useState([]);
  const [canceledOrders, setCanceledOrders] = useState([]);

  const [showAllPending, setShowAllPending] = useState(false);
  const [showAllConfirmed, setShowAllConfirmed] = useState(false);
  const [showAllCanceled, setShowAllCanceled] = useState(false);

  const [storedSubtotal, setStoredSubtotal] = useState(null); // Store the subtotal from localStorage

  useEffect(() => {
    fetchOrders('http://localhost:3001/orders/pending', setPendingOrders, 'pendingOrders');
    fetchOrders('http://localhost:3001/orders/confirmed', setConfirmedOrders, 'confirmedOrders');
    fetchOrders('http://localhost:3001/orders/canceled', setCanceledOrders, 'canceledOrders');

    // Get the subtotal from localStorage when the component mounts
    const savedSubtotal = localStorage.getItem('subtotal');
    if (savedSubtotal) {
      setStoredSubtotal(parseFloat(savedSubtotal));
    }
  }, []);

  const fetchOrders = async (url, setState, orderType) => {
    try {
      await axios.get(url)
        .then((res) => {
          console.log(res.data);
          setState(res.data[orderType]);
        })
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleConfirm = async (orderId) => {
    try {
      await axios.patch(`http://localhost:3001/orders/confirm?transactId=${orderId}`)
        .then((res) => {
          console.log(res.data);
          setPendingOrders(pendingOrders.filter(order => order.id !== orderId));
          fetchOrders('http://localhost:3001/orders/pending', setPendingOrders, 'pendingOrders');
          fetchOrders('http://localhost:3001/orders/confirmed', setConfirmedOrders, 'confirmedOrders');
        })
    } catch (error) {
      console.error('Error confirming order:', error);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit', 
      hour12: false 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const renderOrders = (orders, status, showAll) => {
    const displayOrders = showAll ? orders : orders.slice(0, 3);
  
    return (
      <table className={`order-table ${status}`}>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Customer Email</th>
            <th>Product Name (ID)</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Subtotal</th> {/* Added column for Subtotal */}
            <th>Date Ordered</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {displayOrders.map(order => {
            // Calculate the subtotal for each order
            const orderTotal = order.ordered_products.sum_total * order.ordered_products.order_qty;
            const negotiatedPrice = order.negotiationPrice; // If you have negotiation price in the order
            const subtotal = negotiatedPrice ? negotiatedPrice : orderTotal; // Use negotiated price if exists

            // Check if there is a stored subtotal from localStorage and display it
            const displayedSubtotal = storedSubtotal ? storedSubtotal : subtotal;

            return (
              <tr key={order.id}>
                <td>{order.transaction_id}</td>
                <td>{order.email}</td>
                <td>{order.ordered_products.product_name} (ID: {order.ordered_products.product_id})</td>
                <td>{order.ordered_products.order_qty}</td>
                <td>{'Rs:' + orderTotal.toFixed(2)}</td> {/* Show original price */}
                <td>{'Rs:' + displayedSubtotal.toFixed(2)}</td> {/* Display the subtotal from localStorage if exists */}
                <td>{formatDate(order.order_date)}</td>
                <td>
                  {status === 'pending' ? (
                    <button className="confirm-button" onClick={() => handleConfirm(order.transaction_id)}>Confirm</button>
                  ) : (
                    <button className="confirm-button disabled" disabled>Confirmed</button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };
  
  return (
    <div className="admin-order-listing">
      <div className="column">
        <h2 id="h2-pending">Pending Orders</h2>
        {renderOrders(pendingOrders, 'pending', showAllPending)}
        {pendingOrders.length > 3 && (
          <button className="see-more-button" onClick={() => setShowAllPending(!showAllPending)}>
            {showAllPending ? 'See Less' : 'See More'}
          </button>
        )}
      </div>

      <div className="column">
        <h2 id="h2-confirmed">Confirmed Orders</h2>
        {renderOrders(confirmedOrders, 'confirmed', showAllConfirmed)}
        {confirmedOrders.length > 3 && (
          <button className="see-more-button" onClick={() => setShowAllConfirmed(!showAllConfirmed)}>
            {showAllConfirmed ? 'See Less' : 'See More'}
          </button>
        )}
      </div>

      <div className="column">
        <h2 id="h2-cancelled">Canceled Orders</h2>
        {renderOrders(canceledOrders, 'canceled', showAllCanceled)}
        {canceledOrders.length > 3 && (
          <button className="see-more-button" onClick={() => setShowAllCanceled(!showAllCanceled)}>
            {showAllCanceled ? 'See Less' : 'See More'}
          </button>
        )}
      </div>
    </div>
  );
};

export default AdminOrderListing;
