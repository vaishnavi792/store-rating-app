import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    // 🔐 Redirect to login if no token present
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchStores = async () => {
      try {
        // ✅ Corrected endpoint '/all'
        const res = await axios.get('http://localhost:5000/api/stores/all', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setStores(res.data);
      } catch (err) {
        console.error(err);
        alert('Store load failed');
      }
    };

    fetchStores();
  }, [navigate]);

  const handleRatingSubmit = async (storeId) => {
    const token = localStorage.getItem('token');
    try {
      const ratingValue = ratings[storeId];
      await axios.post(
        'http://localhost:5000/api/ratings',
        { storeId, ratingValue },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert(`Rating submitted for Store ID ${storeId}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Rating failed');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Welcome to Store Dashboard</h2>
      {stores.map((store) => (
        <div
          key={store.id}
          style={{ border: '1px solid #ccc', marginBottom: 10, padding: 10 }}
        >
          <h4>{store.name}</h4>
          <p>{store.address}</p>
          <p>⭐ Average Rating: {store.averageRating || 'No rating yet'}</p>
          <select
            value={ratings[store.id] || ''}
            onChange={(e) =>
              setRatings({ ...ratings, [store.id]: e.target.value })
            }
          >
            <option value="">Give Rating</option>
            {[1, 2, 3, 4, 5].map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
          <button onClick={() => handleRatingSubmit(store.id)}>
            Submit Rating
          </button>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
