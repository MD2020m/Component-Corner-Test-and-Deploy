import ProductCard from './components/ProductCard';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import CartItem from './components/CartItem';
import {useState} from 'react';


function App() {

  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    const newProduct = {
      id: cart.length + 1,
      name: product.name,
      price: product.price
    }
    const newCart = [...cart, newProduct];
    setCart(newCart);
    console.log(newCart);
  }

  const removeFromCart = (productName) => {
    setCart(cart.filter(product => product.name !== productName));
    console.log('remove worked');
  }

  const cartCount = cart.reduce((total, product) => total +1, 0);

  const products = [
  { 
    id: 1, 
    name: "Wireless Headphones", 
    price: 99.99, 
    image: "https://placehold.co/600x400",
    description: "Premium noise-cancelling headphones with 30-hour battery life",
    addToCart: handleAddToCart
  },
  { 
    id: 2, 
    name: "Smart Watch", 
    price: 249.99, 
    image: "https://placehold.co/600x400",
    description: "Fitness tracker with heart rate monitor and GPS",
    addToCart: handleAddToCart
  },
  { 
    id: 3, 
    name: "Bluetooth Speaker", 
    price: 79.99, 
    image: "https://placehold.co/600x400",
    description: "Portable waterproof speaker with 360-degree sound",
    addToCart: handleAddToCart
  },
  { 
    id: 4, 
    name: "Laptop Stand", 
    price: 49.99, 
    image: "https://placehold.co/600x400",
    description: "Ergonomic aluminum stand for laptops and tablets",
    addToCart: handleAddToCart
  },
  { 
    id: 5, 
    name: "Webcam", 
    price: 129.99, 
    image: "https://placehold.co/600x400",
    description: "4K webcam with auto-focus and noise reduction",
    addToCart: handleAddToCart
  },
  { 
    id: 6, 
    name: "Mechanical Keyboard", 
    price: 159.99, 
    image: "https://placehold.co/600x400",
    description: "RGB backlit keyboard with custom switches",
    addToCart: handleAddToCart
  }
];

  return (
    <div className="app">
      <Hero 
        title='A New src' subtitle='A place for components and component collectors'
        callToAction="Find the perfect component for whatever it is you're working on!" />
      <Header storeName='Featured Products'  cartCount={cartCount}/>
      {products.map(product => (
        <ProductCard 
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
          description={product.description}
          handleAddToCart={product.addToCart}
        />
      ))}
      {cart.length > 0 ? (cart.map(product => (
        <CartItem
          key={product.id}
          name={product.name}
          price={product.price}
          onRemove={removeFromCart}
        />
      ))) : (
        <div>
          <h3>Your cart it empty</h3>
        </div>
      )}
      <p>Cart total: {cart.reduce((total, product) => total + product.price, 0)}</p>
      <Footer storeName='Component Corner' info='A new component storefront' content='Check back regularly for new updates' />
    </div>
  )
}

export default App;