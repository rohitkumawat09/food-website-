import React, { useState } from 'react';
   import { NavLink } from "react-router-dom";

const foodData = [
  {
    id: 'classNameic-burger',
    name: 'classNameic Burger',
    price: '$8.99',
    img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80',
    desc: 'A delicious classNameic burger with fresh lettuce, tomato, cheese, and a juicy beef patty.'
  },
  {
    id: 'pepperoni-pizza',
    name: 'Pepperoni Pizza',
    price: '$12.99',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80',
    desc: 'A cheesy pepperoni pizza topped with savory slices of pepperoni and fresh tomato sauce.'
  },
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    price: '$10.50',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80',
    desc: 'Creamy spaghetti with eggs, cheese, pancetta, and pepper for a classNameic Italian taste.'
  },
  {
    id: 'caesar-salad',
    name: 'Caesar Salad',
    price: '$7.00',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
    desc: 'Fresh romaine lettuce with Caesar dressing, croutons, and Parmesan cheese.'
  },
  {
    id: 'sushi-platter',
    name: 'Sushi Platter',
    price: '$15.99',
    img: 'https://images.unsplash.com/photo-1572441710431-bb066a90401b?auto=format&fit=crop&w=400&q=80',
    desc: 'An assortment of fresh sushi rolls with fish, rice, and vegetables.'
  },
  {
    id: 'beef-tacos',
    name: 'Beef Tacos',
    price: '$9.50',
    img: 'https://images.unsplash.com/photo-1514516870726-3b5e8f03ae5c?auto=format&fit=crop&w=400&q=80',
    desc: 'Soft tortillas filled with seasoned beef, lettuce, cheese, and salsa.'
  }
];

const FoodMenu = () => {
  const [selectedFood, setSelectedFood] = useState(null);

  const showDetail = (food) => {
    setSelectedFood(food);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = () => {
    setSelectedFood(null);
  };

  return (
    <div style={{ backgroundColor: '#fff8f0', fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#d35400' }}>Delicious Food Menu</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '20px auto'
        }}
      >
        {foodData.map((food) => (
          <div
            key={food.id}
            onClick={() => showDetail(food)}
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <img
              src={food.img}
              alt={food.name}
              style={{ width: '100%', height: '150px', objectFit: 'cover' }}
            />
            <div style={{ padding: '15px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#e67e22', margin: '0 0 8px' }}>
                {food.name}
              </h3>
              <p style={{ color: '#888', fontSize: '16px' }}>{food.price}</p>
            </div>
          </div>
        ))}
      </div>


<div
  style={{
    display: 'inline-block',
    margin: '20px 0',
    padding: '10px 20px',
    backgroundColor: '#d35400',
    borderRadius: '5px'
  }}
>
  <NavLink
    to="/"
    style={{
      color: '#fff',
      textDecoration: 'none',
      fontWeight: 'bold',
      display: 'block',
    }}
    className="nav-link"
  >
   ← Back to Home
  </NavLink>
</div>





      {selectedFood && (
        <div
          style={{
            maxWidth: '600px',
            margin: '40px auto 0',
            background: 'white',
            borderRadius: '10px',
            boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
            padding: '20px'
          }}
        >
          <button
            onClick={closeDetail}
            style={{
              background: '#e67e22',
              color: 'white',
              padding: '8px 15px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              marginBottom: '15px'
            }}
          >
            Close
          </button>
          <h2 style={{ color: '#d35400', marginTop: 0 }}>{selectedFood.name}</h2>
          <img
            src={selectedFood.img}
            alt={selectedFood.name}
            style={{ width: '100%', borderRadius: '10px', marginBottom: '15px' }}
          />
          <p style={{ fontSize: '18px', color: '#555' }}>{selectedFood.desc}</p>
          <p style={{ fontSize: '20px', color: '#e67e22', fontWeight: 'bold' }}>{selectedFood.price}</p>
        </div>
      )}
    </div>
  );
};

export default FoodMenu;
