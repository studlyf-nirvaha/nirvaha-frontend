import React, { useState } from 'react';
import { ShoppingCart, Search, X, Heart, Star, MapPin, Truck, Shield, Instagram, MessageCircle } from 'lucide-react';

const categories = [
  'All',
  'Aromatherapy',
  'Yoga',
  'Tea',
  'Meditation',
  'Wellness',
  'Spiritual'
];

// Enhanced product data with multiple images and detailed descriptions
const products = [
  {
    id: 1,
    name: 'Nirvaha Jar',
    price: 199,
    originalPrice: 249,
    currency: '₹',
    images: [
      '/NirvahaJar.png'
    ],
    category: 'Aromatherapy',
    rating: 4.8,
    reviews: 127,
    description: 'The Nirvaha Jar is a unique wellness product inspired by the timeless teachings of the Bhagavad Gita. It contains chits of six different emotional modes, each representing a state of mind drawn from the Gita’s philosophy.Every chit is designed to guide the user through self-reflection, emotional regulation, and mindful living. By simply picking a chit daily, the user can connect with ancient wisdom and apply it to modern life-helping them find clarity, calmness, and inner strength.',
    features: [
      'Six Emotional Modes Inspired by Bhagavad Gita',
      'Daily Self-Reflection Practice',
      'Customizable for Users',
      'Affordable & Accessible Wellness Tool',
    ],
    inStock: true,
    fastDelivery: true,
    freeShipping: true
  },
  {
    id: 2,
    name: 'Nirvaha Spiritual Journey Kit',
    price: 399,
    originalPrice: 499,
    currency: '₹',
    images: [
      '/SpiritualJourneyKit.png'
    ],
    category: 'Yoga',
    rating: 4.9,
    reviews: 89,
    description: 'The Nirvaha Spiritual Journey Kit is a guided wellness and mindfulness toolkit inspired by the timeless wisdom of the Bhagavad Gita. Designed to help individuals navigate life’s challenges, it combines daily practices, reflection tools, and mindful activities that strengthen inner balance, emotional intelligence, and spiritual awareness.',
    features: [
      'Daily Practices for Mindfulness and Self-Reflection',
      'Reflective Journals and Guided Exercises',
      'Mindful Activities and Creative Expressions',
      'Comprehensive Guidebook and Resource Library'
    ],
    inStock: true,
    fastDelivery: true,
    freeShipping: true
  },
  {
    id: 3,
    name: 'Nirvaha Essential Kit',
    price: 250,
    originalPrice: 400,
    currency: '₹',
    images: [
      '/Book.png'
    ],
    category: 'Wellness',
    rating: 4.7,
    reviews: 156,
    description: 'The Nirvaha Essential Kit is a thoughtfully curated wellness box inspired by the wisdom of the Bhagavad Gita. It’s designed to bring balance, mindfulness, and inner strength into everyday life. Combining reflection, aromatherapy, and symbolic keepsakes, this kit helps users cultivate spiritual awareness while staying connected to timeless values. Ideal as a personal companion or a thoughtful gift, it transforms wellness into a daily ritual of peace and clarity.',
    features: [
      'Daily Practices for Mindfulness and Self-Reflection',
      'Reflective Journals and Guided Exercises',
      'Mindful Activities and Creative Expressions',
      'Comprehensive Guidebook and Resource Library'
    ],
    inStock: true,
    fastDelivery: true,
    freeShipping: true
  },
  {
    id: 4,
    name: 'Nirvaha “Breathe and Be” Wellness Kit',
    price: 329,
    originalPrice: 499,
    currency: '₹',
    images: [
      '/agarbathi.png'
    ],
    category: 'Meditation',
    rating: 4.6,
    reviews: 73,
    description: 'The Nirvaha “Breathe and Be” Wellness Kit is a calming ritual box designed to help users pause, breathe, and reconnect with themselves. Combining aromatherapy, mindful breathing, and guided digital experiences, this kit transforms stress into serenity. It’s an everyday reminder that inner peace is just a breath away.',
    features: [
      'Aromatherapy Calm Blend Oil',
      'Premium Incense Stick & Holder',
      '“Breathe and Be” Affirmation Card',
      '1-Minute Calming Visualization',
    ],
    inStock: true,
    fastDelivery: true,
    freeShipping: true
  },
];

const Marketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [productDetailOpen, setProductDetailOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  type Product = typeof products[0];
  type CartItem = Product & { quantity: number };
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = products.filter(
    (p) =>
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const incrementQty = (productId: number) => {
    setCart((prev) => prev.map((item) => 
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrementQty = (productId: number) => {
    setCart((prev) => prev
      .map((item) => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0)
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setSelectedImageIndex(0);
    setProductDetailOpen(true);
  };

  const closeProductDetail = () => {
    setProductDetailOpen(false);
    setSelectedProduct(null);
  };

  const placeOrderViaInstagram = () => {
    const orderDetails = cart.map(item => 
      `${item.name} x${item.quantity} - ${item.currency}${item.price}`
    ).join('\n');
    
    const total = getCartTotal();
    const message = `Hi! I'd like to place an order for:\n\n${orderDetails}\n\nTotal: $${total.toFixed(2)}\n\nPlease let me know the next steps!`;
    
    // Open Instagram with pre-filled message
    const instagramUrl = `https://www.instagram.com/_nirvaha_?igsh=amxrZXZ5emJuOHoz`;
    window.open(instagramUrl, '_blank');
    
    // Show success message
    alert('Order details sent! Please contact us on Instagram to complete your purchase.');
    setCartOpen(false);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-100 px-4 py-12 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Wellness Marketplace</h1>
          <button 
            className="relative p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="h-6 w-6 text-teal-600" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-1 font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* Search and Categories */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for wellness products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium border transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                    ? 'bg-teal-600 text-white border-teal-600' 
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-teal-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
              {/* Product Image */}
              <div className="relative">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                />
                {product.fastDelivery && (
                  <div className="absolute top-2 left-2 bg-teal-500 text-white text-xs px-2 py-1 rounded-full">
                    Fast Delivery
                  </div>
                )}
                {product.freeShipping && (
                  <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full">
                    Free Shipping
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl font-bold text-teal-600">{product.currency}{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">{product.currency}{product.originalPrice}</span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-2 rounded-lg font-medium hover:from-teal-600 hover:to-emerald-700 transition-all duration-200"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="px-4 py-2 border border-teal-500 text-teal-600 rounded-lg font-medium hover:bg-teal-50 transition-colors"
                    onClick={() => openProductDetail(product)}
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Modal */}
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
                <button 
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  onClick={() => setCartOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{item.name}</h4>
                          <p className="text-teal-600 font-bold">{item.currency}{item.price}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                            onClick={() => decrementQty(item.id)}
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                            onClick={() => incrementQty(item.id)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="text-red-500 hover:text-red-700"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold">Total:</span>
                      <span className="text-2xl font-bold text-teal-600">{getCartTotal().toFixed(2)}</span>
                    </div>
                    
                    <button
                      className="w-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3 rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-emerald-700 transition-all duration-200 flex items-center justify-center gap-2"
                      onClick={placeOrderViaInstagram}
                    >
                      <Instagram className="h-5 w-5" />
                      Place Order via Instagram
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Product Detail Modal */}
        {productDetailOpen && selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h2>
                  <button 
                    className="text-gray-500 hover:text-gray-700"
                    onClick={closeProductDetail}
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Side - Images */}
                  <div className="space-y-4">
                    <div className="aspect-square overflow-hidden rounded-xl">
                      <img 
                        src={selectedProduct.images[selectedImageIndex]} 
                        alt={selectedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex gap-2 overflow-x-auto">
                      {selectedProduct.images.map((image: string, index: number) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                            index === selectedImageIndex 
                              ? 'border-teal-500' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <img src={image} alt={`${selectedProduct.name} ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Side - Product Details */}
                  <div className="space-y-6">
                    {/* Price and Rating */}
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl font-bold text-teal-600">{selectedProduct.currency}{selectedProduct.price}</span>
                        {selectedProduct.originalPrice > selectedProduct.price && (
                          <span className="text-lg text-gray-500 line-through">{selectedProduct.currency}{selectedProduct.originalPrice}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          <span className="font-semibold">{selectedProduct.rating}</span>
                        </div>
                        <span className="text-gray-500">({selectedProduct.reviews} reviews)</span>
                      </div>
                      {selectedProduct.freeShipping && (
                        <div className="flex items-center gap-2 text-emerald-600">
                          <Truck className="h-4 w-4" />
                          <span className="font-medium">Free Shipping</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                    </div>

                    {/* Features */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Key Features</h3>
                      <ul className="space-y-1">
                        {selectedProduct.features.map((feature: string, index: number) => (
                          <li key={index} className="flex items-center gap-2 text-gray-600">
                            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                      <button
                        className="flex-1 bg-gradient-to-r from-teal-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-teal-600 hover:to-emerald-700 transition-all duration-200"
                        onClick={() => {
                          addToCart(selectedProduct);
                          closeProductDetail();
                        }}
                      >
                        Add to Cart
                      </button>
                      <button
                        className="px-6 py-3 border border-teal-500 text-teal-600 rounded-xl font-medium hover:bg-teal-50 transition-colors"
                        onClick={() => {
                          addToCart(selectedProduct);
                          closeProductDetail();
                          setCartOpen(true);
                        }}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Marketplace;