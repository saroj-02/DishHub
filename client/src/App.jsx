import React, { useState, useEffect, useMemo, useRef } from 'react';
import { io } from 'socket.io-client';
import { UtensilsCrossed, Search, ChefHat, CheckCircle2, XCircle, X } from 'lucide-react';
import DishCard from './components/DishCard';
import Toast from './components/Toast';

// Configure backend URLs
const API_BASE_URL = 'http://localhost:5001';

export default function App() {
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'published' | 'unpublished'
  const [updatingId, setUpdatingId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [socketConnected, setSocketConnected] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const dialogRef = useRef(null);

  // 1. Fetch initial dishes list
  const fetchDishes = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/dishes`);
      if (!res.ok) throw new Error('Network response error');
      const data = await res.json();
      setDishes(data);
    } catch (err) {
      console.error('❌ Error fetching dishes:', err);
    }
  };

  useEffect(() => {
    fetchDishes();

    // 2. Initialize socket connection
    const socket = io(API_BASE_URL);

    socket.on('connect', () => {
      console.log('🔌 Connected to real-time sync server');
      setSocketConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('🔌 Disconnected from real-time sync server');
      setSocketConnected(false);
    });

    // 3. Socket real-time updates listener
    socket.on('dish_updated', (event) => {
      const { dish, source } = event;
      console.log('📢 Received real-time update:', event);

      // Update dishes array
      setDishes((prevDishes) => 
        prevDishes.map((d) => (d.dishId === dish.dishId ? dish : d))
      );

      // Update selected dish details if currently open in modal
      setSelectedDish((prevSelected) => {
        if (prevSelected && prevSelected.dishId === dish.dishId) {
          return { ...prevSelected, ...dish };
        }
        return prevSelected;
      });

      // Add a toast notification
      const newToast = {
        id: Date.now() + Math.random(),
        dishId: dish.dishId,
        dishName: dish.dishName,
        isPublished: dish.isPublished,
        source: source // 'user' | 'backend'
      };

      setToasts((prev) => [newToast, ...prev]);

      // Auto dismiss toast after 5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 5000);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Light-dismiss backdrop listener fallback for dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleBackdropClick = (event) => {
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();
      const isInside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      if (!isInside) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, []);

  const handleOpenDialog = (dish) => {
    setSelectedDish(dish);
    dialogRef.current?.showModal();
  };

  const handleCloseDialog = () => {
    dialogRef.current?.close();
  };

  // 4. Toggle publish status API call
  const handleToggle = async (id) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`${API_BASE_URL}/api/dishes/${id}/toggle`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!res.ok) throw new Error('Failed to update status');
    } catch (err) {
      console.error('❌ Error updating dish status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  // 5. Dismiss Toast manually
  const handleCloseToast = (toastId) => {
    setToasts((prev) => prev.filter((t) => t.id !== toastId));
  };

  // 6. Statistics Calculations
  const stats = useMemo(() => {
    const total = dishes.length;
    const published = dishes.filter((d) => d.isPublished).length;
    const unpublished = total - published;
    return { total, published, unpublished };
  }, [dishes]);

  // 7. Filtering & Searching logic
  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesSearch = dish.dishName
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      const matchesFilter = 
        filter === 'all' || 
        (filter === 'published' && dish.isPublished) ||
        (filter === 'unpublished' && !dish.isPublished);

      return matchesSearch && matchesFilter;
    });
  }, [dishes, searchTerm, filter]);

  return (
    <main className="app-container">
      {/* Header bar */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-logo-container">
            <UtensilsCrossed size={36} className="brand-logo" />
            <h1 className="brand-title">DishHub</h1>
          </div>
          <p className="brand-subtitle">Real-time menu synchronization and publishing console</p>
        </div>

        {/* Live sync socket status */}
        <div className="connection-status" id="socket-status">
          <span className={`status-dot ${socketConnected ? 'connected' : 'disconnected'}`} />
          <span>{socketConnected ? 'Live Connection Active' : 'Offline - Reconnecting'}</span>
        </div>
      </header>

      {/* Stats bar */}
      <section className="stats-bar" aria-label="Menu Statistics">
        <div className="stat-card" id="stat-total">
          <div className="stat-icon-container all">
            <ChefHat size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total Dishes</span>
          </div>
        </div>

        <div className="stat-card" id="stat-published">
          <div className="stat-icon-container published">
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.published}</span>
            <span className="stat-label">Published</span>
          </div>
        </div>

        <div className="stat-card" id="stat-unpublished">
          <div className="stat-icon-container unpublished">
            <XCircle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.unpublished}</span>
            <span className="stat-label">Unpublished</span>
          </div>
        </div>
      </section>

      {/* Toolbar (Search & Filter) */}
      <section className="dashboard-toolbar" aria-label="Controls">
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="search"
            placeholder="Search dishes by name..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="search-dish-input"
            aria-label="Search dishes"
          />
        </div>

        <div className="filter-group" role="group" aria-label="Filter menu items">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            id="filter-all-btn"
          >
            All Items
          </button>
          <button
            className={`filter-btn ${filter === 'published' ? 'active' : ''}`}
            onClick={() => setFilter('published')}
            id="filter-published-btn"
          >
            Published
          </button>
          <button
            className={`filter-btn ${filter === 'unpublished' ? 'active' : ''}`}
            onClick={() => setFilter('unpublished')}
            id="filter-unpublished-btn"
          >
            Unpublished
          </button>
        </div>
      </section>

      {/* Dishes grid */}
      <section className="dishes-grid" aria-label="Dishes list">
        {filteredDishes.length > 0 ? (
          filteredDishes.map((dish) => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              onToggle={handleToggle}
              updatingId={updatingId}
              onClick={handleOpenDialog}
            />
          ))
        ) : (
          <div className="empty-state">
            <ChefHat size={48} className="empty-icon" />
            <h2 className="empty-title">No Dishes Found</h2>
            <p className="empty-desc">
              We couldn't find any dishes matching search criteria. Try modifying your filters or search term.
            </p>
          </div>
        )}
      </section>

      {/* Real-time Notification Toasts */}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={handleCloseToast} />
        ))}
      </div>

      {/* Modern, Glassmorphic Dish Details Modal */}
      <dialog
        ref={dialogRef}
        className="dish-dialog"
        closedby="any"
        aria-labelledby="dialog-title"
        onClose={handleCloseDialog}
      >
        {selectedDish && (
          <div className="dialog-content">
            {/* Close Button */}
            <button 
              className="dialog-close-btn" 
              onClick={handleCloseDialog} 
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            {/* Hero Section */}
            <div className="dialog-hero">
              <img 
                src={selectedDish.imageUrl} 
                alt={selectedDish.dishName} 
                className="dialog-hero-image" 
              />
              <div className="dialog-hero-overlay" />
              <div className="dialog-hero-text">
                <span className={`dish-badge ${selectedDish.isPublished ? 'published' : 'unpublished'}`}>
                  {selectedDish.isPublished ? 'Published' : 'Unpublished'}
                </span>
                <h2 id="dialog-title" className="dialog-title">{selectedDish.dishName}</h2>
              </div>
            </div>

            {/* Modal Body Info */}
            <div className="dialog-body">
              {/* Ingredients Column */}
              <div className="dialog-section ingredients-section">
                <h3 className="section-title">
                  <UtensilsCrossed size={18} className="section-icon" />
                  Ingredients
                </h3>
                <ul className="ingredients-list">
                  {selectedDish.ingredients && selectedDish.ingredients.length > 0 ? (
                    selectedDish.ingredients.map((ing, idx) => (
                      <li key={idx} className="ingredient-item">
                        <span className="bullet-dot">•</span>
                        <span>{ing}</span>
                      </li>
                    ))
                  ) : (
                    <li className="no-data">No ingredients listed.</li>
                  )}
                </ul>
              </div>

              {/* Recipe Steps Column */}
              <div className="dialog-section recipe-section">
                <h3 className="section-title">
                  <ChefHat size={18} className="section-icon" />
                  Recipe Instructions
                </h3>
                <ol className="recipe-steps">
                  {selectedDish.recipe && selectedDish.recipe.length > 0 ? (
                    selectedDish.recipe.map((step, idx) => (
                      <li key={idx} className="recipe-step-item">
                        <span className="step-number">{idx + 1}</span>
                        <p className="step-text">{step}</p>
                      </li>
                    ))
                  ) : (
                    <li className="no-data">No recipe instructions listed.</li>
                  )}
                </ol>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </main>
  );
}
