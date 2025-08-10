// Cart.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Cart.css';
import { jwtDecode } from 'jwt-decode';
import Expire from '../../../components/Expire';

// Modal for Payment Method Selection
const PaymentModal = ({ onClose, onSelect }) => (
  <div className="modal">
    <div className="modal-content">
      <h2>Select Payment Method</h2>
      <button onClick={() => onSelect('Cash on Delivery')}>Cash on Delivery</button>
      <button onClick={() => onSelect('UPI')}>UPI</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  </div>
);

const Cart = () => {
  const [cartList, setCartList] = useState([]);
  const [cartQty, setCartQty] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartEmpty, setIsCartEmpty] = useState(true);
  const [requestMessage, setRequestMessage] = useState(0);
  const [key, setKey] = useState(0);
  const [bgColor, setBgColor] = useState("#C62828");
  const [showModal, setShowModal] = useState(false); // For showing payment modal
  const [paymentMethod, setPaymentMethod] = useState('');
  const [negotiationPrice, setNegotiationPrice] = useState(null); // State for storing the negotiation price
  const [negotiationPercentage, setNegotiationPercentage] = useState(''); // For the user input
  const shipping = 0; // Set shipping cost to 0 for this scenario (can be dynamic)

  const userEmail = jwtDecode(localStorage.getItem('token')).email;

  useEffect(() => {
    fetchCart();
    setIsLoading(false);
  }, []);

  const getOrderTotal = () => {
    let orderTotal = 0;
    cartList.forEach((item) => {
      orderTotal = orderTotal + item.price * item.cart_qty;
    });
    return orderTotal;
  };

  const getSubtotal = () => {
    let subtotal = 0;
    
    // Create an object to store productId and subtotal pairs
    const productSubtotals = {};
  
    // If there is a negotiated price, use that; otherwise, calculate the total
    if (negotiationPrice !== null) {
      subtotal = negotiationPrice; // Return the negotiated price
    } else {
      cartList.forEach(item => {
        const itemSubtotal = item.price * item.cart_qty;
        subtotal += itemSubtotal;
  
        // Save the product ID and its corresponding subtotal to localStorage
        productSubtotals[item.product_id] = itemSubtotal;
      });
      subtotal += shipping; // Add shipping cost
    }
  
    // Save the subtotal for all products in the localStorage
    localStorage.setItem('subtotal', subtotal.toFixed(2));
  
    // Also store each product's subtotal by its ID in localStorage
    localStorage.setItem('productSubtotals', JSON.stringify(productSubtotals));
  
    return subtotal;
  };
  
  const fetchCart = async () => {
    await axios
      .get(`http://localhost:3001/cart/?email=${userEmail}`)
      .then((res) => {
        setCartList(res.data.cart_items);
        setCartQty(res.data.totalQty);
        setIsCartEmpty(false);
        console.log(res.data);
      })
      .catch((error) => {
        setIsCartEmpty(true);
        if (error.response) {
          console.log(error.response.data);
        } else if (error.request) {
          console.log(error.request);
        }
      });
  };

  const addToCart = async (productId) => {
    await axios
      .get(`http://localhost:3001/cart/${productId}?email=${userEmail}`)
      .then((res) => {
        setCartList(res.data.cartItems);
        setCartQty(res.data.totalCartQty);
        setRequestMessage(res.data.message);
        setKey(key + 1);
        setBgColor("#2E7D32");
        console.log(res.data);
      })
      .catch((error) => {
        if (error.response) {
          if (error.response.status === 409) {
            console.log(error.response.data);
            setRequestMessage(`${error.response.data.message} (Available stock: ${error.response.data.quantity_in_stock})`);
            setKey(key + 1);
            setBgColor("#D32F2F");
          }
        }
      });
  };

  const removeFromCart = async (itemId, clearQty) => {
    await axios
      .delete(`http://localhost:3001/cart/${itemId}?email=${userEmail}`, { params: { clearQty } })
      .then((res) => {
        setRequestMessage(res.data.message);
        setKey(key + 1);
        setBgColor("#C62828");
        setCartList(res.data.your_cart.cart_items);
        setCartQty(res.data.your_cart.total_quantity);
        if (res.data.your_cart.total_quantity === 0) {
          setIsCartEmpty(true);
        }
        console.log(res.data);
      })
      .catch((error) => {
        if (error.response.status === 404) {
          setCartList(error.response.data.your_cart.cart_items);
          setCartQty(error.response.data.your_cart.total_quantity);
          setRequestMessage(error.response.data.message);
          setKey(key + 1);
          setBgColor("#D32F2F");
        }
      });
  };

  const checkoutCart = async () => {
    if (cartQty === 0) {
      setRequestMessage("Shopping cart is empty!");
      setKey(key + 1);
      setBgColor("#D32F2F");
      return;
    }

    if (negotiationPrice === null) {
      setRequestMessage("Please apply negotiation before checkout.");
      setKey(key + 1);
      setBgColor("#D32F2F");
      return;
    }

    setShowModal(true); // Show modal to select payment method
  };

  const handlePaymentMethodSelection = (method) => {
    setPaymentMethod(method);
    setShowModal(false); // Close the modal
    proceedWithCheckout(method);
  };

  const proceedWithCheckout = async (method) => {
    // Handle checkout with the selected payment method and negotiation price
    await axios
      .post(`http://localhost:3001/orders?email=${userEmail}`, {
        paymentMethod: method,
        totalAmount: negotiationPrice || getOrderTotal(), // Send the negotiated price or original price
      })
      .then((res) => {
        console.log(res.data);
        setRequestMessage(res.data.message);
        setKey(key + 1);
        setBgColor("#2E7D2F");
        setCartList([]);
        setCartQty(0);
      })
      .catch((error) => {
        if (error.response) {
          console.log(error.response.data);
        }
      });
  };

  const clearCart = async () => {
    await axios
      .delete(`http://localhost:3001/clearcart?email=${userEmail}`)
      .then((res) => {
        setRequestMessage(res.data.message);
        setKey(key + 1);
        setBgColor("#C62828");
        setCartList([]);
        setCartQty(0);
        setIsCartEmpty(true);
      })
      .catch((error) => {
        if (error.response) {
          console.log(error.response.data);
        } else if (error.request) {
          console.log(error.request);
        }
      });
  };

  const handleNegotiation = () => {
    // Calculate the new price after applying the negotiation percentage
    const total = getOrderTotal();
    const discount = (parseFloat(negotiationPercentage) / 100) * total;
    const newPrice = total - discount;
    setNegotiationPrice(newPrice);
  };

  // Function to show the cart summary message
  const showCartSummaryMessage = () => {
    let summaryMessage = "Cart Summary:\n";
    cartList.forEach(item => {
      const itemSubtotal = item.price * item.cart_qty;
      summaryMessage += `${item.name} | QTY: ${item.cart_qty} | Rs: ${itemSubtotal.toFixed(2)}\n`;
    });
    summaryMessage += `\nTotal: Rs: ${getSubtotal().toFixed(2)}`;
    
    alert(summaryMessage);  // You can use alert, or you can display the message in a different UI element
  };

  return (
    <div id="shopping-cart">
      <span id="cart-title">Shopping Cart (Total: {cartQty})</span>
      <div id="cart-summary-container">
        <div id="cart-items">
          {isLoading && <h4>Loading...</h4>}
          {!isLoading && isCartEmpty ? (
            <h3>Your cart is empty!</h3>
          ) : (
            cartList.map((item, index) => {
              return (
                <div className="cart-card" id={item.id} key={index}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-name">{item.name}</div>
                  <button onClick={() => removeFromCart(item.product_id, 'false')} className="remove-from-cart">
                    -
                  </button>
                  <div>QTY: {item.cart_qty}</div>
                  <button onClick={() => addToCart(item.product_id)} className="remove-from-cart">
                    +
                  </button>
                  <button onClick={() => removeFromCart(item.product_id, 'true')} className="remove-from-cart end">
                    X
                  </button>
                </div>
              );
            })
          )}
          {!isCartEmpty && <button onClick={() => clearCart()} className="clear-cart">Clear Cart</button>}
        </div>
        <div id="summary">
          <div id="summary-container">
            <h2>Summary</h2>
            <p>Order Total: Rs: {getOrderTotal().toFixed(2)}</p>
            <p>Shipping: Rs: {shipping.toFixed(2)}</p>
            <p>Subtotal: Rs: {negotiationPrice !== null ? negotiationPrice.toFixed(2) : getOrderTotal().toFixed(2)}</p>
          </div>
          <div>
            <button onClick={() => checkoutCart()} disabled={negotiationPrice === null}>CHECKOUT</button>
            {/* Button to show cart summary message */}
            <button onClick={showCartSummaryMessage}>Show Cart Summary</button>
          </div>

          {/* Negotiation input field */}
          {negotiationPrice === null && (
            <div>
              <label>
                Enter Negotiation Percentage:
                <input
                  type="number"
                  value={negotiationPercentage}
                  onChange={(e) => setNegotiationPercentage(e.target.value)}
                  placeholder="Enter percentage"
                />
              </label>
              <button onClick={handleNegotiation}>Apply Negotiation</button>
            </div>
          )}

          {negotiationPrice !== null && (
            <div>
              <p>Negotiated Price: Rs. {negotiationPrice.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
      {showModal && <PaymentModal onClose={() => setShowModal(false)} onSelect={handlePaymentMethodSelection} />}
      <Expire delay="3000" text={requestMessage} bgColor={bgColor} expireKey={key} />
    </div>
  );
};

export default Cart;
