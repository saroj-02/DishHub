import React from 'react';

export default function DishCard({ dish, onToggle, updatingId, onClick }) {
  const isUpdating = updatingId === dish.dishId;

  return (
    <article 
      className={`dish-card ${isUpdating ? 'updating' : ''}`} 
      id={`dish-${dish.dishId}`}
      role="button"
      tabIndex={0}
      onClick={() => onClick(dish)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(dish);
        }
      }}
    >
      {/* Badge overlay */}
      <span className={`dish-badge ${dish.isPublished ? 'published' : 'unpublished'}`}>
        {dish.isPublished ? 'Published' : 'Unpublished'}
      </span>
      
      {/* Image container */}
      <div className="dish-image-container">
        <img 
          src={dish.imageUrl} 
          alt={dish.dishName} 
          className="dish-image" 
          loading="lazy" 
        />
        <div className="dish-image-overlay" />
      </div>

      {/* Content details */}
      <div className="dish-details">
        <h3 className="dish-title" title={dish.dishName}>{dish.dishName}</h3>
        
        <div className="dish-footer">
          <span className="status-text">
            Status: {dish.isPublished ? 'Visible' : 'Hidden'}
          </span>
          
          {/* iOS-Style Toggle Switch */}
          <label 
            className="switch" 
            aria-label={`Toggle publish status for ${dish.dishName}`}
            onClick={(e) => e.stopPropagation()}
          >
            <input 
              type="checkbox" 
              checked={dish.isPublished} 
              onChange={() => onToggle(dish.dishId)}
              disabled={isUpdating}
              id={`toggle-input-${dish.dishId}`}
            />
            <span className="slider" />
          </label>
        </div>
      </div>
    </article>
  );
}
