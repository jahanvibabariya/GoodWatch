import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getAllUsers, deleteUser, getAllReviews, moderateReview } from '../services/api';
import { FaTrash, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import '../css/AdminDashboard.css';

function AdminDashboard() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [allReviews, setAllReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAdmin()) {
      navigate('/');
      return;
    }
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      if (activeTab === 'users') {
        const usersData = await getAllUsers();
        setUsers(usersData);
      } else if (activeTab === 'reviews') {
        const reviewsData = await getAllReviews();
        setAllReviews(reviewsData);
      }
    } catch (err) {
      setError('Failed to load data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
        setUsers(users.filter((u) => u._id !== userId));
      } catch (err) {
        alert('Failed to delete user');
        console.error(err);
      }
    }
  };

  const handleModerateReview = async (reviewId, action) => {
    try {
      await moderateReview(reviewId, action);
      loadData();
    } catch (err) {
      alert('Failed to moderate review');
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user?.username}</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          User Management
        </button>
        <button
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Review Moderation
        </button>
        <button
          className={`tab-btn ${activeTab === 'movies' ? 'active' : ''}`}
          onClick={() => setActiveTab('movies')}
        >
          Movie Management
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="admin-content">
        {activeTab === 'users' && (
          <div className="users-section">
            <h2>Registered Users ({users.length})</h2>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.username}</td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`role-badge ${u.role}`}>{u.role}</span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        {u._id !== user?.id && u.role !== 'admin' && (
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="delete-btn"
                          >
                            <FaTrash /> Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="reviews-section">
            <h2>Review Moderation</h2>
            <p className="info-message">
              Review moderation helps maintain quality and remove inappropriate content.
            </p>
            {allReviews.length === 0 ? (
              <p className="no-data">No reviews to moderate at this time.</p>
            ) : (
              <div className="reviews-list">
                {allReviews.map((review) => (
                  <div key={review._id} className="review-card">
                    <div className="review-header">
                      <span className="review-user">{review.username}</span>
                      <span className="review-date">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h4>{review.title}</h4>
                    <p>{review.content}</p>
                    <div className="review-actions">
                      <button
                        onClick={() => handleModerateReview(review._id, 'approve')}
                        className="approve-btn"
                      >
                        <FaCheckCircle /> Approve
                      </button>
                      <button
                        onClick={() => handleModerateReview(review._id, 'reject')}
                        className="reject-btn"
                      >
                        <FaTimesCircle /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'movies' && (
          <div className="movies-section">
            <h2>Movie Management</h2>
            <p className="info-message">
              Movie data is sourced from TMDB. You can manage custom movie entries and metadata here.
            </p>
            <div className="coming-soon">
              <p>🎬 Movie management features coming soon!</p>
              <ul>
                <li>Add custom movies</li>
                <li>Edit movie information</li>
                <li>Manage streaming platforms</li>
                <li>Update movie metadata</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
