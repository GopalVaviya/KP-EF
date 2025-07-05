import React from 'react';
import Icon from './Icon';

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  systemSize: string;
  installDate: string;
  avatar?: string;
}

interface ReviewCardProps {
  review: Review;
  className?: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, className = '' }) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={i} name="star" size={16} className="text-yellow-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative">
          <Icon name="star" size={16} className="text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Icon name="star" size={16} className="text-yellow-400 fill-current" />
          </div>
        </div>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Icon key={`empty-${i}`} name="star" size={16} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 cursor-pointer hover-lift h-full review-card ${className}`}>
      {/* Rating */}
      <div className="flex items-center mb-4">
        <div className="flex items-center mr-2">
          {renderStars(review.rating)}
        </div>
        <span className="text-sm font-semibold text-gray-700">
          {review.rating}/5
        </span>
      </div>

      {/* Review Text */}
      <p className="text-gray-700 mb-6 leading-relaxed">
        "{review.review}"
      </p>

      {/* Client Info */}
      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">{review.name}</h4>
            <p className="text-sm text-gray-600">{review.location}</p>
          </div>
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0 ml-3">
            {review.avatar ? (
              <img
                src={review.avatar}
                alt={`${review.name} - KP Solar Customer`}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  // Fallback to gradient avatar if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span class="text-white font-bold text-sm">
                          ${review.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    `;
                  }
                }}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-500">
          <div>{review.systemSize}</div>
          <div>Installed: {review.installDate}</div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
