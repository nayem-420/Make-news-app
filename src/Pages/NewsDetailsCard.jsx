import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
    return (
      <div>
        <img className="w-full h-[350px] object-cover rounded-lg" src={news.image_url} alt="" />
        <h1 className="font-bold my-3">{news.title}</h1>
        <p className="text-accent">{news.details}</p>
        <Link to={`/category/${news.category_id}`} className='btn btn-primary my-3'>⬅ All news in this category</Link>
      </div>
    );
};

export default NewsDetailsCard;