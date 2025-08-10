import React, { useState, useEffect } from 'react';
import PurchaseHistory from './PurchaseHistory';
import './UserProfile.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Expire from '../../../../components/Expire';
import StarRating from './StarRating';  // Import StarRating component

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [purchasedProducts, setPurchasedProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [feedbackMessage, setFeedbackMessage] = useState('');  // Store feedback message
  const [rating, setRating] = useState(null);  // Store the rating

  // for popup
  const [key, setKey] = useState(0);
  const [requestMessage, setRequestMessage] = useState('');
  const [bgColor, setBgColor] = useState('#0A6847');

  const userEmail = jwtDecode(localStorage.getItem('token')).email;

  useEffect(() => {
    fetchUser();
    fetchOrdersByUser();
  }, []);

  const fetchUser = async () => {
    await axios.get(`http://localhost:3001/user?email=${encodeURIComponent(userEmail)}`)
      .then((res) => {
        setUser(res.data.user[0]);
        setFormData(res.data.user[0]);
      })
      .catch((error) => {
        console.log(error.response || error.request);
      });
  };

  const fetchOrdersByUser = async () => {
    await axios.get(`http://localhost:3001/orders?email=${encodeURIComponent(userEmail)}`)
      .then((res) => {
        setPurchasedProducts(res.data.transactions);
      })
      .catch((error) => {
        console.log(error.response || error.request);
      });
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleFeedback = () => {
    // Clear previous feedback message and rating
    setFeedbackMessage('');
    setRating(null);
    // Redirect to the feedback section or open a modal
    navigate('/feedback'); // Assuming you have a route for /feedback
  };

  const handleRatingSubmit = (userRating) => {
    setRating(userRating);
    // Show appropriate message based on rating
    if (userRating > 3) {
      setFeedbackMessage('Thank you for your feedback!');
    } else {
      setFeedbackMessage('We will improve it!');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:3001/user', { ...formData })
      .then((res) => {
        setUser(formData);
        setIsEditing(false);
        setRequestMessage(res.data.message);
        setKey(key + 1);
        setBgColor('#0A6847');
      })
      .catch((error) => {
        setRequestMessage(`Failed to update personal info! (Error: ${error.response.status})`);
        setKey(key + 1);
        setBgColor('#D32F2F');
      });
  };

  const handleCancel = (e) => {
    e.preventDefault();
    setFormData(user);
    setIsEditing(false);
  };

  return (
    <div className="user-profile">
      <img src={'https://via.placeholder.com/150'} alt={`${user.name}'s profile`} className="profile-picture" />
      <h2>{isEditing ? 'Edit Profile' : `Profile`}</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <label>
            Edit Name:
            <input type="text" name="first_name" placeholder='First Name' value={formData.first_name} onChange={handleChange} required />
            <input type="text" name="middle_name" placeholder='Middle Name' value={formData.middle_name} onChange={handleChange} />
            <input type="text" name="last_name" placeholder='Last Name' value={formData.last_name} onChange={handleChange} required />
          </label>
          <div className='btn-container'>
            <button type="submit" onClick={handleCancel}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      ) : (
        <div>
          <div className="user-info">
            <p><strong>Full Name:</strong> {user.first_name} {user.middle_name} {user.last_name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button className="logout-button" onClick={handleSignOut}>Logout</button>
          </div>
          <hr />
          <PurchaseHistory items={purchasedProducts} />
        </div>
      )}
      
      {/* Show star rating component */}
      <StarRating onRatingSubmit={handleRatingSubmit} />
      
      {/* Display feedback message based on rating */}
      {rating && <p>{feedbackMessage}</p>}

      {/* Display the expiration message */}
      <Expire delay="3000" text={requestMessage} bgColor={bgColor} expireKey={key} />
    </div>
  );
};

export default UserProfile;
