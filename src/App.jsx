import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useLocation,
} from "react-router-dom";
import { useState } from "react";

// ---- Logo ----
import logoPic from "./assets/logo.png";

import banner from "./assets/banner.jpeg";
import bespoke from "./assets/bespoke.png";

// ---- Kundan Images ----
import k1 from "./assets/img13.jpeg";
import k2 from "./assets/img14.jpeg";
import k3 from "./assets/img3.jpg";

// ---- Kundan Bangles Images ----
import kb1 from "./assets/k1.jpeg";
import kb2 from "./assets/k2.jpeg";
import kb3 from "./assets/k3.jpeg";
import kb4 from "./assets/k4.jpeg";
import kb5 from "./assets/k5.jpeg";
import kb6 from "./assets/k6.jpeg";
import kb7 from "./assets/k7.jpeg";
import kb8 from "./assets/k8.jpeg";
import kb9 from "./assets/k9.jpeg";
import kb10 from "./assets/k10.jpeg";
import kb11 from "./assets/k11.jpeg";
import kb12 from "./assets/k12.jpeg";

// ---- Kundan SET Images (6 images) ----
import ks1 from "./assets/ks1.jpeg";
import ks2 from "./assets/ks2.jpeg";
import ks3 from "./assets/ks3.jpeg";
import ks4 from "./assets/ks4.jpeg";
import ks5 from "./assets/ks5.jpeg";
import ks6 from "./assets/ks6.jpeg";

// ---- Kundan EARRINGS NEW (6 images) ----
import ke1 from "./assets/ke1.jpeg";
import ke2 from "./assets/ke2.jpeg";
import ke3 from "./assets/ke3.jpeg";
import ke4 from "./assets/ke4.jpeg";
import ke5 from "./assets/ke5.jpeg";
import ke6 from "./assets/ke6.jpeg";

// ---- Minimal Images ----
import m1 from "./assets/img1.jpeg";
import m2 from "./assets/img2.jpeg";
import m3 from "./assets/img3.jpeg";
import m4 from "./assets/img4.jpeg";
import m5 from "./assets/img5.jpeg";
import m6 from "./assets/img6.jpeg";
import m7 from "./assets/img7.jpeg";
import m8 from "./assets/img8.jpeg";
import m9 from "./assets/img9.jpeg";
import m10 from "./assets/img10.jpeg";
import m11 from "./assets/img11.jpeg";
import m12 from "./assets/img12.jpeg";

// ---- Gifting Images ----
import g1 from "./assets/img1.jpeg";
import g2 from "./assets/img2.jpeg";
import g3 from "./assets/img3.jpg";

// ---- Category Thumbnails ----
import catKundan from "./assets/cat-kundan.jpeg";
import catMinimal from "./assets/kundan-necklace.webp";
import catGifting from "./assets/bespoke.png";

// ---------------------- GLOBAL UNIQUE ID COUNTER ----------------------
let globalId = 1;
const getId = () => globalId++;

// ---------------------- PRODUCT DATA WITH UNIQUE IDs ----------------------
const kundanImages = [k1, k2, k3].map((img) => ({
  id: getId(),
  img,
  title: "Kundan Collection",
  price: 250,
  desc: "Beautiful handcrafted Kundan jewellery.",
}));

const minimalProducts = [
  { img: m1, title: "Beaded Bracelet", price: 450, desc: "Lightweight daily wear set" },
  { img: m2, title: "Daily Wear", price: 500, desc: "Classic pearl beauty" },
  { img: m3, title: "Pearl & Beads", price: 450, desc: "Simple and stylish" },
  { img: m4, title: "Golden Bloom Jewelry Set", price: 500, desc: "Perfect modern touch" },
  { img: m5, title: "Daily Wear", price: 500, desc: "Cute elegant" },
  { img: m6, title: "Daily Wear", price: 500, desc: "Perfect for casual" },
  { img: m7, title: "Elegant Chain", price: 600, desc: "Minimal luxury" },
  { img: m8, title: "Blooming Beauty Set", price: 600, desc: "Elegant shine" },
  { img: m9, title: "Luxury Studs", price: 600, desc: "Simple and beautiful" },
  { img: m10, title: "Classic Set", price: 500, desc: "Minimal royal look" },
  { img: m11, title: "Chain Bracelet With Stud", price: 600, desc: "Beautiful gifting option" },
  { img: m12, title: "Pearl & Pink Butterfly Set", price: 500, desc: "Lightweight & stylish" },
].map((p) => ({ ...p, id: getId() }));

const giftingImages = [g1, g2, g3].map((img) => ({
  id: getId(),
  img,
  title: "Gift Item",
  price: 199,
  desc: "Premium gifting jewellery item.",
}));

const kundanBanglesProducts = [
  { img: kb1, title: "Kundan Bangle", price: 1200 },
  { img: kb2, title: "Kundan Bangle", price: 1200 },
  { img: kb3, title: "Kundan Bangle", price: 1200 },
  { img: kb4, title: "Kundan Bangle", price: 1200 },
  { img: kb5, title: "Kundan Bangle", price: 1200 },
  { img: kb6, title: "Kundan Bangle", price: 700 },
  { img: kb7, title: "Kundan Bangle", price: 700 },
  { img: kb8, title: "Kundan Bangle", price: 550 },
  { img: kb9, title: "Kundan Bangle", price: 700 },
  { img: kb10, title: "Kundan Bangle", price: 700 },
  { img: kb11, title: "Kundan Bangle", price: 550 },
  { img: kb12, title: "Kundan Bangle", price: 700 },
].map((p) => ({ ...p, id: getId(), desc: "Premium handcrafted Kundan bangle" }));

const kundanSetProducts = [ks1, ks2, ks3, ks4, ks5, ks6].map((img, i) => ({
  id: getId(),
  img,
  title: `Kundan Set ${i + 1}`,
  price: [1300, 1450, 1450, 1300, 1200, 1200][i],
  desc: "Exquisite Kundan necklace set",
}));

const kundanEarringsProducts = [ke1, ke2, ke3, ke4, ke5, ke6].map((img, i) => ({
  id: getId(),
  img,
  title: `Kundan Earrings ${i + 1}`,
  price: [350, 400, 450, 500, 550, 450][i],
  desc: "Elegant Kundan earrings",
}));

// ------------------- PRICE SETTINGS -------------------
const taxPercent = 10;
const discountPercent = 5;

// ------------------- HEADER -------------------
function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <img src={logoPic} alt="Haya Jewels" className="logo-img" />
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/kundan">Kundan</Link>
          <Link to="/minimal">Minimal</Link>
          <Link to="/gifting">Gifting</Link>
        </nav>
      </div>
    </header>
  );
}

// ------------------- FOOTER -------------------
function Footer() {
  return (
    <footer className="footer">
      <h1>Stay Connected:</h1>
      <p>Instagram: @hayajewels</p>
      <p>Facebook: Haya Jewels</p>
      <p>Whatsapp: 0314-7945841</p>
    </footer>
  );
}

// ------------------- PRODUCT DETAIL -------------------
function ProductDetail() {
  const { state } = useLocation();           // product passed via Link state
  const { id: paramId } = useParams();       // fallback for direct URL access
  const [cartOpen, setCartOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // If product was passed via state → use it (recommended way)
  // Otherwise try to find by id from all products
  let product = state?.product;

  if (!product && paramId) {
    const all = [
      ...kundanImages,
      ...minimalProducts,
      ...giftingImages,
      ...kundanBanglesProducts,
      ...kundanSetProducts,
      ...kundanEarringsProducts,
    ];
    product = all.find((p) => p.id === Number(paramId));
  }

  if (!product) {
    return <div className="container">Product not found</div>;
  }

  const taxAmount = (product.price * taxPercent) / 100;
  const discountAmount = (product.price * discountPercent) / 100;
  const totalPrice = product.price + taxAmount - discountAmount;

  return (
    <div className="container">
      <h2 className="section-title">Product Detail</h2>
      <div className="product-detail">
        <img src={product.img} alt={product.title} className="product-detail-img" />
        <div className="product-info">
          <h3>{product.title}</h3>
          <p className="price">Rs {product.price}</p>
          <p className="description">{product.desc || "No description available"}</p>
          <button className="buy-btn" onClick={() => setCartOpen(true)}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${cartOpen ? "open" : ""}`}>
        <button className="close-cart" onClick={() => setCartOpen(false)}>
          ×
        </button>
        <h3>Cart Summary</h3>
        <p>Price: Rs {product.price}</p>
        <p>Tax ({taxPercent}%): Rs {taxAmount.toFixed(2)}</p>
        <p>Discount ({discountPercent}%): -Rs {discountAmount.toFixed(2)}</p>
        <hr />
        <p>
          <strong>Total: Rs {totalPrice.toFixed(2)}</strong>
        </p>
        <button
          className="confirm-btn"
          onClick={() => {
            setOrderSuccess(true);
            setCartOpen(false);
          }}
        >
          Confirm Order
        </button>
      </div>

      {orderSuccess && (
        <div className="order-modal">
          <div className="order-modal-content">
            <h2>Order Successfully Placed!</h2>
            <button className="confirm-btn" onClick={() => setOrderSuccess(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------- PRODUCT GRID -------------------
function ProductGrid({ title, products }) {
  return (
    <div className="container">
      <h2 className="section-title">{title}</h2>
      <div className="image-grid">
        {products.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} state={{ product: p }}>
            <div className="product-card">
              <img src={p.img} alt={p.title} />
              <h4>{p.title}</h4>
              {p.price && <p>Rs {p.price}</p>}
              {p.desc && <p>{p.desc}</p>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ------------------- PAGE COMPONENTS -------------------
function Kundan() {
  const categoryItems = [
    { img: k1, title: "Kundan Bangles", link: "/kundan-bangles" },
    { img: k2, title: "Kundan Sets", link: "/kundan-set" },
    { img: k3, title: "Kundan Earrings", link: "/kundan-earrings" },
  ];

  return (
    <div className="container">
      <h2 className="section-title">Kundan Collection</h2>
      <div className="image-grid">
        {categoryItems.map((item, i) => (
          <div key={i} className="product-card">
            <Link to={item.link}>
              <img src={item.img} alt={item.title} />
            </Link>
            <h4>{item.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

function KundanBanglesPage() {
  return <ProductGrid title="Kundan Bangles" products={kundanBanglesProducts} />;
}
function KundanSetPage() {
  return <ProductGrid title="Kundan Sets" products={kundanSetProducts} />;
}
function KundanEarringsPage() {
  return <ProductGrid title="Kundan Earrings" products={kundanEarringsProducts} />;
}
function Minimal() {
  return <ProductGrid title="Minimal Accessories" products={minimalProducts} />;
}
function Gifting() {
  // return <ProductGrid title="" products={giftingImages} />;
  return (
     <div className="container">
      <h2 className="section-title">Bespoke & Gifting</h2>
   <div className="banner-bespoke">
        <img src={bespoke} alt="Jewellery Banner" />
      </div>
    </div>
  )
}

function Home() {
  return (
    <div className="container">
      <div className="banner">
        <img src={banner} alt="Jewellery Banner" />
      </div>

      <div className="category-grid">
        <Link to="/kundan" className="category-box">
          <img src={catKundan} alt="Kundan" />
          <h3>Kundan Collections</h3>
        </Link>

        <Link to="/minimal" className="category-box">
          <img src={catMinimal} alt="Minimal" />
          <h3>Minimal Accessories</h3>
        </Link>

        <Link to="/gifting" className="category-box">
          <img src={catGifting} alt="Gifting" />
          <h3>Bespoke & Gifting</h3>
        </Link>
      </div>
    </div>
  );
}

// ------------------- MAIN APP -------------------
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kundan" element={<Kundan />} />
        <Route path="/kundan-bangles" element={<KundanBanglesPage />} />
        <Route path="/kundan-set" element={<KundanSetPage />} />
        <Route path="/kundan-earrings" element={<KundanEarringsPage />} />
        <Route path="/minimal" element={<Minimal />} />
        <Route path="/gifting" element={<Gifting />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;