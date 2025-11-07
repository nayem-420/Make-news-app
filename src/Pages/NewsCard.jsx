import React from 'react';
import { FaBookmark, FaEye, FaShare, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
  const {
      id,
      title,
      rating,
      total_view,
      author,
      image_url,
      details,
    } = news;
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Author Section */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <img
              src={author.img}
              alt="Author"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-800">{author.name}</h3>
              <p className="text-sm text-gray-500">{author.published_date}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <FaBookmark size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <FaShare size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="p-4">
          <h2 className="text-xl font-bold text-gray-900 leading-tight">
            {title}
          </h2>
        </div>

        {/* Image */}
        <div className="px-4">
          <img
            src={image_url}
            alt="News"
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="p-4">
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            {details.split(" ").slice(0, 50).join(" ")}...
          </p>
          <Link to={`/news-details/${id}`} className="text-orange-500 font-semibold hover:text-orange-600 transition">
            Read More
          </Link>
        </div>

        {/* Footer - Rating and Views */}
        <div className="flex items-center justify-between px-4 pb-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                size={18}
                className="fill-orange-400 text-orange-400"
              />
            ))}
            <span className="ml-2 text-sm font-semibold text-gray-700">
              {rating.number}
            </span>
            <span className="ml-2 text-sm font-semibold text-gray-700">
              {rating.badge}
            </span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <FaEye size={18} />
            <span className="text-sm font-semibold">{total_view}</span>
          </div>
        </div>
      </div>
    );
};

export default NewsCard;