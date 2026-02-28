import React from 'react';

const DealCard = ({ deal }) => {
  const discount = deal.original_price && deal.deal_price 
    ? Math.round(((deal.original_price - deal.deal_price) / deal.original_price) * 100) 
    : null;

  return (
    <a 
      href={deal.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 flex flex-col h-full cursor-pointer"
    >
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${deal.platform === 'Amazon' ? 'bg-orange-100 text-orange-800' : deal.platform === 'Flipkart' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
            {deal.platform || 'Deal'}
          </span>
          {discount && (
            <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
              {discount}% OFF
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 mb-2 line-clamp-2 flex-grow">
          {deal.product_name}
        </h3>
        
        <div className="mt-auto pt-4 border-t border-gray-50">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ₹{deal.deal_price?.toLocaleString('en-IN')}
            </span>
            {deal.original_price && (
              <span className="text-sm text-gray-500 line-through">
                ₹{deal.original_price?.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          
          {deal.card_offer && (
            <div className="mt-2 text-xs text-emerald-600 font-medium bg-emerald-50 p-2 rounded flex items-start gap-1">
              <span className="mt-0.5">💳</span>
              <span>{deal.card_offer}</span>
            </div>
          )}
        </div>
      </div>
    </a>
  );
};

export default DealCard;
