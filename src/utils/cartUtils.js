// Cart utility functions
export const getCart = () => {
  try {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error("Error getting cart:", error);
    return [];
  }
};

export const addToCart = (product) => {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id || item._id === product._id || item._id === product.id);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ 
      id: product.id || product._id,
      _id: product._id || product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1 
    });
  }
  
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event('storage'));
  return cart;
};

export const removeFromCart = (id) => {
  const cart = getCart().filter((item) => 
    item.id !== id && item._id !== id
  );
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event('storage'));
  return cart;
};

export const updateQuantity = (id, quantity) => {
  const cart = getCart();
  const item = cart.find((item) => 
    item.id === id || item._id === id
  );
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(id);
    }
    item.quantity = quantity;
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event('storage'));
  }
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem("cart");
  window.dispatchEvent(new Event('storage'));
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartItemCount = () => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};

export const isInCart = (id) => {
  const cart = getCart();
  return cart.some((item) => 
    item.id === id || item._id === id
  );
};

export const getCartItems = () => {
  return getCart();
};


