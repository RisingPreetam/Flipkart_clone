import { StarRating } from '@/components/common/Rating';
import { formatDate } from '@/utils/formatters';
import { FiCheck } from 'react-icons/fi';

function ReviewCard({ review }) {
  return (
    <div className="border-b border-flipkart-gray-100 py-4 last:border-0">
      <div className="flex items-center gap-3 mb-2">
        <StarRating value={review.rating} size={14} />
        <span className="text-sm font-semibold text-flipkart-gray-700">{review.title}</span>
      </div>
      <p className="text-sm text-flipkart-gray-500 mb-2 leading-relaxed">{review.comment}</p>
      <div className="flex items-center gap-3 text-xs text-flipkart-gray-400">
        <span className="font-medium">{review.user}</span>
        {review.verified && (
          <span className="flex items-center gap-1 text-flipkart-green">
            <FiCheck size={12} /> Verified Purchase
          </span>
        )}
        <span>{formatDate(review.date)}</span>
      </div>
    </div>
  );
}

export default function ReviewSection({ reviews, rating, ratingCount }) {
  if (!reviews || reviews.length === 0) return null;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage: (reviews.filter((r) => r.rating === star).length / reviews.length) * 100,
  }));

  return (
    <div className="bg-white rounded-sm shadow-card p-4 md:p-6">
      <h2 className="section-title mb-4">
        <span className="w-1 h-6 bg-flipkart-blue rounded-full" />
        Ratings & Reviews
      </h2>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {/* Overall rating */}
        <div className="flex flex-col items-center justify-center md:min-w-[180px] py-4">
          <span className="text-4xl font-bold text-flipkart-gray-700">{rating}</span>
          <StarRating value={rating} size={18} />
          <span className="text-sm text-flipkart-gray-400 mt-1">
            {ratingCount?.toLocaleString('en-IN')} ratings
          </span>
        </div>

        {/* Distribution */}
        <div className="flex-1 space-y-2">
          {ratingDistribution.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-sm text-flipkart-gray-500 w-6 text-right">{star}★</span>
              <div className="flex-1 h-2.5 bg-flipkart-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    star >= 4 ? 'bg-flipkart-green' : star === 3 ? 'bg-flipkart-orange' : 'bg-flipkart-red'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-xs text-flipkart-gray-400 w-8">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews list */}
      <div className="border-t border-flipkart-gray-100 pt-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}
