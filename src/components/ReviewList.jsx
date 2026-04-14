import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { updateReview, deleteReview } from '../services/api';
import ReviewForm from './ReviewForm';
import { FaEdit, FaTrash } from 'react-icons/fa';
import '../css/ReviewList.css';

function ReviewList({ reviews, onReviewUpdate }) {
  const { user, isAuthenticated } = useAuth();
  const [editingReviewId, setEditingReviewId] = useState(null);

  const handleEdit = (reviewId) => {
    setEditingReviewId(reviewId);
  };

  const handleUpdate = async (reviewId, reviewData) => {
    try {
      await updateReview(reviewId, reviewData);
      setEditingReviewId(null);
      onReviewUpdate();
    } catch (err) {
      console.error('Failed to update review:', err);
    }
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(reviewId);
        onReviewUpdate();
      } catch (err) {
        console.error('Failed to delete review:', err);
      }
    }
  };

  const canModifyReview = (review) => {
    return isAuthenticated() && user && (user.id === review.userId || user.role === 'admin');
  };

  if (!reviews || reviews.length === 0) {
    return <div className="no-reviews">No reviews yet. Be the first to write one!</div>;
  }

  return (
    <div className="review-list">
      {reviews.map((review) => (
        <div key={review._id} className="review-item">
          {editingReviewId === review._id ? (
            <ReviewForm
              initialData={review}
              onSubmit={(data) => handleUpdate(review._id, data)}
              onCancel={() => setEditingReviewId(null)}
            />
          ) : (
            <>
              <div className="review-header">
                <div className="review-author">
                  <span className="author-name">{review.username || 'Anonymous'}</span>
                  <span className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {canModifyReview(review) && (
                  <div className="review-actions">
                    <button onClick={() => handleEdit(review._id)} className="edit-btn">
                      <FaEdit />
                    </button>
                    <button onClick={() => handleDelete(review._id)} className="delete-btn">
                      <FaTrash />
                    </button>
                  </div>
                )}
              </div>
              <h4 className="review-title">{review.title}</h4>
              <p className="review-content">{review.content}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ReviewList;
