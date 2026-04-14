import { useState } from 'react';
import '../css/ReviewForm.css';

function ReviewForm({ onSubmit, onCancel, initialData = null }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.content.length < 10) {
      setError('Review content must be at least 10 characters long');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="review-form-container">
      <form onSubmit={handleSubmit} className="review-form">
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="title">Review Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter a title for your review"
            maxLength="100"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Your Review</label>
          <textarea
            id="content"
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your review here..."
            rows="6"
          />
          <span className="char-count">{formData.content.length} characters</span>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {initialData ? 'Update Review' : 'Submit Review'}
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReviewForm;
