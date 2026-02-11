/**
 * Product reviews section: summary, list, and write form.
 */
import { useEffect, useState, useCallback } from 'react';
import { StarRating } from './StarRating';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const fetchReviews = useCallback(async () => {
    try {
      const data = await api.get(`/products/${productId}/reviews`);
      setReviews(data.reviews ?? []);
      setSummary(data.summary ?? null);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  if (loading) {
    return (
      <section className="mt-12 pt-10 border-t border-[var(--color-brand)]/10">
        <div className="h-6 w-40 bg-[var(--color-brand)]/10 animate-pulse rounded mb-4" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-[var(--color-brand)]/10 animate-pulse rounded" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-12 pt-10 border-t border-[var(--color-brand)]/10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-brand)] mb-2">
            Reviews
          </h2>
          {summary && summary.totalReviews > 0 && (
            <div className="flex items-center gap-3">
              <StarRating rating={summary.averageRating} size="lg" />
              <span className="text-lg font-semibold text-[var(--color-brand)]">
                {summary.averageRating}
              </span>
              <span className="text-sm text-[var(--color-brand-muted)]">
                ({summary.totalReviews} {summary.totalReviews === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Write a Review'}
        </Button>
      </div>

      {/* Rating distribution bar */}
      {summary && summary.totalReviews > 0 && (
        <div className="mb-8 max-w-sm">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = summary.distribution?.[String(star)] ?? 0;
            const pct = summary.totalReviews > 0 ? (count / summary.totalReviews) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-2 mb-1">
                <span className="text-xs text-[var(--color-brand-muted)] w-12">{star} star</span>
                <div className="flex-1 h-2 bg-[var(--color-brand)]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-accent)] rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-[var(--color-brand-muted)] w-8 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Review form */}
      {showForm && (
        <ReviewForm
          productId={productId}
          defaultAuthor={isAuthenticated ? (user?.user_metadata?.full_name || '') : ''}
          onSubmitted={() => {
            setShowForm(false);
            fetchReviews();
          }}
        />
      )}

      {/* Reviews list */}
      {reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <p className="text-[var(--color-brand-muted)] text-sm">
          No reviews yet. Be the first to share your thoughts!
        </p>
      )}
    </section>
  );
}


function ReviewCard({ review }) {
  return (
    <div className="border-b border-[var(--color-brand)]/10 pb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <StarRating rating={review.rating} size="sm" />
          <span className="text-sm font-medium text-[var(--color-brand)]">{review.author}</span>
          {review.verified && (
            <span className="text-xs text-[var(--color-morning-blue)] bg-[var(--color-morning-blue)]/10 px-2 py-0.5 rounded">
              Verified Purchase
            </span>
          )}
        </div>
        <time className="text-xs text-[var(--color-brand-muted)]">{review.date}</time>
      </div>
      <p className="text-sm text-[var(--color-brand-muted)] leading-relaxed">{review.comment}</p>
    </div>
  );
}


function ReviewForm({ productId, defaultAuthor, onSubmitted }) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!author.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!comment.trim()) {
      setError('Please write a comment');
      return;
    }

    setSubmitting(true);
    try {
      await api.post(`/products/${productId}/reviews`, {
        author: author.trim(),
        rating,
        comment: comment.trim(),
      });
      onSubmitted();
    } catch (err) {
      setError(err.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white border border-[var(--color-brand)]/10 rounded-lg">
      <h3 className="text-lg font-semibold text-[var(--color-brand)] mb-4">Write a Review</h3>

      {error && (
        <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <Input
          label="Your Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Jane D."
          required
        />

        <div>
          <label className="text-sm font-medium text-[var(--color-brand)] mb-2 block">Rating</label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl transition-colors ${
                  star <= rating ? 'text-[var(--color-accent)]' : 'text-[var(--color-brand)]/20'
                }`}
                aria-label={`${star} star${star !== 1 ? 's' : ''}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="review-comment" className="text-sm font-medium text-[var(--color-brand)] mb-2 block">
            Your Review
          </label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Share your experience with this product..."
            className="w-full px-4 py-2 border border-[var(--color-brand)]/20 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] bg-[var(--color-cream)] resize-none"
            required
          />
        </div>

        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Review'}
        </Button>
      </div>
    </form>
  );
}
