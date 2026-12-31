
import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Camera,
  MessageCircle,
  Plus,
  Minus,
  Trash2,
  Heart,
  Upload,
  Truck,
  ShieldCheck,
  Frame,
  Sparkles,
  MapPin,
  Phone,
  Mail
} from "lucide-react";

const WHATSAPP = "2349073116663";

const products = [
  {
    id: 1,
    name: "The Royal Gold Frame",
    category: "Luxury Frames",
    price: 18500,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
    description: "A sophisticated gold-finished frame designed to bring timeless elegance to your favourite artwork.",
    sizes: ["8 × 10", "12 × 16", "16 × 20"]
  },
  {
    id: 2,
    name: "Classic Black Portrait",
    category: "Portrait Frames",
    price: 15000,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900",
    description: "A refined black frame for portraits, memories and beautiful interior spaces.",
    sizes: ["8 × 10", "12 × 16", "16 × 20"]
  },
  {
    id: 3,
    name: "Golden Gallery Frame",
    category: "Luxury Frames",
    price: 22000,
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=900",
    description: "An expressive gallery-style frame with an elegant finish.",
    sizes: ["12 × 16", "16 × 20", "20 × 24"]
  },
  {
    id: 4,
    name: "Minimalist White Frame",
    category: "Modern Frames",
    price: 12000,
    image: "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=900",
    description: "Clean lines and understated beauty for contemporary interiors.",
    sizes: ["8 × 10", "12 × 16", "16 × 20"]
  },
  {
    id: 5,
    name: "Heritage Wooden Frame",
    category: "Wooden Frames",
    price: 17500,
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=900",
    description: "A warm wooden finish that gives photographs a classic presentation.",
    sizes: ["8 × 10", "12 × 16", "16 × 20"]
  },
  {
    id: 6,
    name: "The Statement Portrait",
    category: "Portrait Frames",
    price: 25000,
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900",
    description: "A bold statement piece for your most treasured portraits.",
    sizes: ["12 × 16", "16 × 20", "20 × 24"]
  },
  {
    id: 7,
    name: "Modern Art Display",
    category: "Modern Frames",
    price: 16000,
    image: "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=900",
    description: "A modern presentation for artwork and decorative prints.",
    sizes: ["8 × 10", "12 × 16", "16 × 20"]
  },
  {
    id: 8,
    name: "Signature Gold Collection",
    category: "Luxury Frames",
    price: 28000,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
    description: "An elevated framing option for photographs and statement artwork.",
    sizes: ["12 × 16", "16 × 20", "20 × 24"]
  }
];

const categories = [
  "All Products",
  "Luxury Frames",
  "Portrait Frames",
  "Modern Frames",
  "Wooden Frames"
];

const money = value =>
  "₦" + Number(value).toLocaleString("en-NG");

function App() {
  const [page, setPage] = useState("home");
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [selectedSize, setSelectedSize] = useState("12 × 16");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [customFile, setCustomFile] = useState(null);
  const [customName, setCustomName] = useState("");
  const [customPhone, setCustomPhone] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [checkoutNote, setCheckoutNote] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filtered = useMemo(() => {
    return products.filter(product =>
      (category === "All Products" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const go = target => {
    setPage(target);
    setSelected(null);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, size = "12 × 16") => {
    const key = `${product.id}-${size}`;

    setCart(current => {
      const existing = current.find(item => item.key === key);

      if (existing) {
        return current.map(item =>
          item.key === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          key,
          size,
          quantity: 1
        }
      ];
    });

    setSelected(null);
    setPage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeQuantity = (key, amount) => {
    setCart(current =>
      current
        .map(item =>
          item.key === key
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const whatsapp = message => {
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const sendOrder = () => {
    if (!checkoutName || !checkoutPhone || !checkoutAddress) {
      alert("Please complete your name, phone number and delivery address.");
      return;
    }

    const items = cart.map(item =>
      `${item.name} (${item.size}) x${item.quantity} - ${money(item.price * item.quantity)}`
    ).join("\n");

    whatsapp(
      `Hello Ranadex Store! I would like to place an order.

Name: ${checkoutName}
Phone: ${checkoutPhone}
Address: ${checkoutAddress}

ORDER:
${items}

Subtotal: ${money(total)}
Additional note: ${checkoutNote || "None"}

Please confirm availability, delivery fees and payment details.`
    );
  };

  const sendCustomRequest = () => {
    if (!customName || !customPhone || !customDescription) {
      alert("Please fill in your name, phone number and project details.");
      return;
    }

    whatsapp(
      `Hello Ranadex Store! I would like a custom frame.

Name: ${customName}
Phone: ${customPhone}
Project details: ${customDescription}
Image attached: ${customFile ? customFile.name : "Not yet attached"}

Please send me a quotation.`
    );
  };

  const toggleFavorite = id => {
    setFavorites(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  function Header() {
    return (
      <header className="header">
        <div className="top-strip">
          <span>CRAFTED WITH CARE. MADE TO BE REMEMBERED.</span>
          <span>IBADAN, NIGERIA · WORLDWIDE INSPIRATION</span>
        </div>

        <div className="nav">
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

          <button className="logo" onClick={() => go("home")}>
            <span className="logo-symbol">R</span>
            <span>
              RANA<span className="gold">DEX</span>
              <small>THE ART OF FRAMING</small>
            </span>
          </button>

          <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
            <button onClick={() => go("home")}>Home</button>
            <button onClick={() => go("shop")}>Shop</button>
            <button onClick={() => go("custom")}>Custom Frames</button>
            <button onClick={() => go("about")}>Our Story</button>
            <button onClick={() => go("contact")}>Contact</button>
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => go("shop")}
              aria-label="Search products"
            >
              <Search />
            </button>

            <button
              className="icon-btn cart-icon"
              onClick={() => go("cart")}
              aria-label="Shopping cart"
            >
              <ShoppingBag />
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>
    );
  }

  function ProductCard({ product }) {
    return (
      <article className="product-card">
        <div
          className="product-image"
          onClick={() => {
            setSelected(product);
            setSelectedSize(product.sizes[1]);
          }}
        >
          <img src={product.image} alt={product.name} loading="lazy" />

          <span className="product-tag">RANADEX SELECTION</span>

          <button
            className={`favorite ${favorites.includes(product.id) ? "active" : ""}`}
            onClick={e => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            aria-label="Save product"
          >
            <Heart
              fill={favorites.includes(product.id) ? "currentColor" : "none"}
            />
          </button>

          <button
            className="quick-add"
            onClick={e => {
              e.stopPropagation();
              setSelected(product);
              setSelectedSize(product.sizes[1]);
            }}
          >
            VIEW DETAILS <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="product-info">
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>

          <div className="product-bottom">
            <strong>{money(product.price)}</strong>

            <button
              onClick={() => {
                setSelected(product);
                setSelectedSize(product.sizes[1]);
              }}
            >
              Explore <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  function Footer() {
    return (
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo footer-logo">
              <span className="logo-symbol">R</span>
              <span>
                RANA<span className="gold">DEX</span>
                <small>THE ART OF FRAMING</small>
              </span>
            </div>

            <p>
              We transform your favourite memories and artwork into
              beautiful pieces worth displaying.
            </p>

            <div className="socials">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Camera />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle />
              </a>
            </div>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <button onClick={() => go("shop")}>Shop all frames</button>
            <button onClick={() => go("custom")}>Custom framing</button>
            <button onClick={() => go("about")}>Our story</button>
          </div>

          <div>
            <h4>GET IN TOUCH</h4>
            <p><MapPin size={15} /> Mokola, Ibadan, Nigeria</p>
            <p><Phone size={15} /> +234 907 311 6663</p>
            <p><Mail size={15} /> rhizkid002@gmail.com</p>
          </div>

          <div>
            <h4>NEED HELP?</h4>
            <p>Questions about sizes, designs or custom orders?</p>

            <button
              className="footer-contact"
              onClick={() =>
                whatsapp("Hello Ranadex Store, I need assistance with your products.")
              }
            >
              Chat with us <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ranadex Store. All rights reserved.</span>
          <span>DESIGNED TO FRAME YOUR WORLD.</span>
        </div>
      </footer>
    );
  }

  function ProductModal() {
    if (!selected) return null;

    return (
      <div
        className="modal-backdrop"
        onClick={() => setSelected(null)}
      >
        <div
          className="product-modal"
          onClick={e => e.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>

          <img src={selected.image} alt={selected.name} />

          <div className="modal-details">
            <span className="eyebrow">{selected.category}</span>
            <h2>{selected.name}</h2>
            <strong className="modal-price">
              {money(selected.price)}
            </strong>

            <p>{selected.description}</p>

            <label>SELECT FRAME SIZE</label>

            <div className="size-options">
              {selected.sizes.map(size => (
                <button
                  key={size}
                  className={selectedSize === size ? "selected" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              className="gold-button full"
              onClick={() => addToCart(selected, selectedSize)}
            >
              ADD TO BAG <ShoppingBag size={17} />
            </button>

            <button
              className="text-button"
              onClick={() =>
                whatsapp(
                  `Hello Ranadex Store, I am interested in ${selected.name}, size ${selectedSize}. Please confirm availability.`
                )
              }
            >
              ASK ABOUT THIS FRAME <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  function Home() {
    return (
      <>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow light">
              THE RANADEX COLLECTION · EST. IBADAN
            </span>

            <h1>
              Some memories
              <br /> deserve <em>more</em>
              <br /> than a photograph.
            </h1>

            <p>
              Beautifully crafted frames. Personalised portraits.
              Timeless pieces made to give your memories a place
              in your world.
            </p>

            <div className="hero-buttons">
              <button
                className="gold-button"
                onClick={() => go("shop")}
              >
                EXPLORE COLLECTION <ArrowUpRight size={17} />
              </button>

              <button
                className="outline-button"
                onClick={() => go("custom")}
              >
                CREATE YOUR FRAME
              </button>
            </div>

            <div className="hero-note">
              <span />
              MADE WITH ATTENTION TO EVERY DETAIL
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200"
              alt="Elegant framed artwork"
            />

            <div className="hero-image-label">
              <span>01 / 04</span>
              <span>THE ART OF PRESERVING MEMORIES</span>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div><Frame /><span>THOUGHTFUL CRAFTSMANSHIP</span></div>
          <div><Sparkles /><span>PERSONALISED DESIGNS</span></div>
          <div><ShieldCheck /><span>QUALITY FINISHES</span></div>
          <div><Truck /><span>DELIVERY OPTIONS</span></div>
        </section>

        <section className="section collection-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED FOR YOUR SPACE</span>
              <h2>Discover the collection.</h2>
            </div>

            <button
              className="underlined"
              onClick={() => go("shop")}
            >
              VIEW ALL PRODUCTS <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="product-grid">
            {products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="custom-banner">
          <div className="custom-image">
            <img
              src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1000"
              alt="Gallery artwork"
            />
          </div>

          <div className="custom-copy">
            <span className="eyebrow light">
              MADE PERSONAL. MADE FOR YOU.
            </span>

            <h2>
              Your picture.
              <br /><em>Your vision.</em>
              <br />Our craftsmanship.
            </h2>

            <p>
              Have a photograph, portrait or artwork you want
              beautifully framed? Tell us what you have in mind
              and let us help bring it to life.
            </p>

            <button
              className="gold-button"
              onClick={() => go("custom")}
            >
              REQUEST A CUSTOM FRAME <ArrowUpRight size={17} />
            </button>
          </div>
        </section>

        <section className="section categories-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR STYLE</span>
              <h2>Explore by collection.</h2>
            </div>
          </div>

          <div className="category-grid">
            {[
              { name: "Luxury Frames", image: products[0].image },
              { name: "Portrait Frames", image: products[1].image },
              { name: "Modern Frames", image: products[3].image }
            ].map(item => (
              <button
                className="category-card"
                key={item.name}
                onClick={() => {
                  setCategory(item.name);
                  go("shop");
                }}
              >
                <img src={item.image} alt={item.name} />
                <div>
                  <span>{item.name}</span>
                  <ArrowUpRight />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="quote-section">
          <span className="eyebrow">THE RANADEX PHILOSOPHY</span>

          <h2>
            Life happens in moments.
            <br />
            <em>We give them a place to live.</em>
          </h2>

          <span className="quote-line" />
          <p>RANADEX STORE · IBADAN, NIGERIA</p>
        </section>
      </>
    );
  }

  function Shop() {
    return (
      <main className="page-wrap">
        <div className="page-heading">
          <span className="eyebrow">THE RANADEX COLLECTION</span>
          <h1>Find your <em>frame.</em></h1>
          <p>
            Discover pieces designed to make your memories
            part of your space.
          </p>
        </div>

        <div className="shop-tools">
          <div className="category-filters">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search frames..."
            />
          </div>
        </div>

        <p className="results-count">
          {filtered.length} PRODUCTS
        </p>

        <div className="product-grid">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <Search size={35} />
            <h3>No frames found</h3>
            <p>Try another search or collection.</p>
          </div>
        )}
      </main>
    );
  }

  function Cart() {
    return (
      <main className="page-wrap">
        <div className="page-heading left-heading">
          <span className="eyebrow">YOUR SELECTION</span>
          <h1>Shopping <em>bag.</em></h1>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <ShoppingBag size={40} />
            <h2>Your bag is waiting.</h2>
            <p>
              Discover a frame that deserves a place in your home.
            </p>

            <button
              className="gold-button"
              onClick={() => go("shop")}
            >
              EXPLORE THE COLLECTION <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map(item => (
                <div className="cart-item" key={item.key}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <span className="eyebrow">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>Size: {item.size}</p>
                    <strong>{money(item.price)}</strong>

                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.key, -1)}>
                        <Minus size={14} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => changeQuantity(item.key, 1)}>
                        <Plus size={14} />
                      </button>

                      <button
                        className="remove"
                        onClick={() =>
                          setCart(current =>
                            current.filter(i => i.key !== item.key)
                          )
                        }
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <span className="eyebrow">ORDER SUMMARY</span>
              <h2>Your total.</h2>

              <div>
                <span>Subtotal</span>
                <strong>{money(total)}</strong>
              </div>

              <div>
                <span>Delivery</span>
                <span>Confirmed separately</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <strong>{money(total)}</strong>
              </div>

              <button
                className="gold-button full"
                onClick={() => go("checkout")}
              >
                PROCEED TO CHECKOUT <ArrowRight size={17} />
              </button>

              <button
                className="text-button"
                onClick={() => go("shop")}
              >
                CONTINUE SHOPPING
              </button>
            </aside>
          </div>
        )}
      </main>
    );
  }

  function Checkout() {
    return (
      <main className="page-wrap">
        <div className="page-heading left-heading">
          <span className="eyebrow">ALMOST YOURS</span>
          <h1>Complete your <em>order.</em></h1>
          <p>
            Submit your details and continue with Ranadex Store on WhatsApp.
          </p>
        </div>

        <div className="checkout-layout">
          <div className="checkout-form">
            <h2>Delivery details</h2>

            <label>
              FULL NAME
              <input
                value={checkoutName}
                onChange={e => setCheckoutName(e.target.value)}
                placeholder="Your full name"
              />
            </label>

            <label>
              PHONE NUMBER
              <input
                value={checkoutPhone}
                onChange={e => setCheckoutPhone(e.target.value)}
                placeholder="Your phone number"
              />
            </label>

            <label>
              DELIVERY ADDRESS
              <textarea
                value={checkoutAddress}
                onChange={e => setCheckoutAddress(e.target.value)}
                placeholder="Your complete delivery address"
              />
            </label>

            <label>
              ORDER NOTES (OPTIONAL)
              <textarea
                value={checkoutNote}
                onChange={e => setCheckoutNote(e.target.value)}
                placeholder="Any additional instructions?"
              />
            </label>

            <button
              className="gold-button full"
              onClick={sendOrder}
            >
              CONTINUE ON WHATSAPP <MessageCircle size={18} />
            </button>

            <p className="secure-note">
              <ShieldCheck size={15} />
              Your order details will be sent directly to Ranadex Store.
            </p>
          </div>

          <aside className="cart-summary">
            <span className="eyebrow">YOUR ORDER</span>

            {cart.map(item => (
              <div className="checkout-item" key={item.key}>
                <span>
                  {item.name} × {item.quantity}
                  <small>{item.size}</small>
                </span>

                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            ))}

            <div className="summary-total">
              <span>Subtotal</span>
              <strong>{money(total)}</strong>
            </div>

            <p>
              Delivery charges and final availability will be confirmed
              by Ranadex Store.
            </p>
          </aside>
        </div>
      </main>
    );
  }

  function Custom() {
    return (
      <main className="page-wrap">
        <div className="page-heading">
          <span className="eyebrow">YOUR IDEA, OUR CRAFT</span>
          <h1>Make it <em>personal.</em></h1>
          <p>
            Tell us about the photograph, portrait or artwork
            you would love to frame.
          </p>
        </div>

        <div className="custom-layout">
          <div className="custom-form">
            <h2>Tell us what you have in mind.</h2>

            <label>
              YOUR NAME
              <input
                value={customName}
                onChange={e => setCustomName(e.target.value)}
                placeholder="Full name"
              />
            </label>

            <label>
              PHONE NUMBER
              <input
                value={customPhone}
                onChange={e => setCustomPhone(e.target.value)}
                placeholder="Phone number"
              />
            </label>

            <label>
              PROJECT DETAILS
              <textarea
                value={customDescription}
                onChange={e => setCustomDescription(e.target.value)}
                placeholder="Describe your preferred frame, size, colour, design and any other details..."
              />
            </label>

            <label className="upload-box">
              <Upload size={25} />
              <strong>
                {customFile
                  ? customFile.name
                  : "Upload your photograph or artwork"}
              </strong>
              <span>Choose an image from your device</span>
              <input
                type="file"
                accept="image/*"
                onChange={e =>
                  setCustomFile(e.target.files?.[0] || null)
                }
              />
            </label>

            <button
              className="gold-button full"
              onClick={sendCustomRequest}
            >
              SEND CUSTOM REQUEST <ArrowUpRight size={17} />
            </button>

            <p className="secure-note">
              Your quotation will be discussed directly with our team
              on WhatsApp. If you upload a file, remember to attach
              it in the WhatsApp conversation too.
            </p>
          </div>

          <div className="custom-aside">
            <img
              src="https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=900"
              alt="Framed artwork inspiration"
            />

            <div>
              <span className="eyebrow">A LITTLE MORE PERSONAL</span>
              <h3>Because no two memories are the same.</h3>
              <p>
                From family portraits to statement pieces, let's create
                something that belongs in your space.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  function About() {
    return (
      <main className="page-wrap">
        <div className="page-heading">
          <span className="eyebrow">GET TO KNOW US</span>
          <h1>More than a <em>frame.</em></h1>
          <p>
            A place where photographs, art and memories find
            their perfect presentation.
          </p>
        </div>

        <div className="about-layout">
          <img
            src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1100"
            alt="Artwork and framing"
          />

          <div>
            <span className="eyebrow">OUR APPROACH</span>

            <h2>
              Every picture has a story. Every frame should honour it.
            </h2>

            <p>
              Ranadex Store is a frame design business based in
              Mokola, Ibadan. We create and offer different kinds
              of picture frames and designs, helping customers
              give their photographs and artwork a beautiful presentation.
            </p>

            <p>
              Whether you are looking for an elegant portrait frame
              or a personalised design, we invite you to speak with
              our team about your ideas.
            </p>

            <button
              className="gold-button"
              onClick={() => go("shop")}
            >
              DISCOVER OUR COLLECTION <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </main>
    );
  }

  function Contact() {
    return (
      <main className="page-wrap">
        <div className="page-heading">
          <span className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>Let's talk <em>frames.</em></h1>
          <p>
            Questions, custom requests or product enquiries?
            Our team is a message away.
          </p>
        </div>

        <div className="contact-grid">
          <div>
            <MapPin />
            <span className="eyebrow">VISIT US</span>
            <h3>Our location</h3>
            <p>Mokola, Ibadan, Oyo State, Nigeria</p>
          </div>

          <div>
            <Phone />
            <span className="eyebrow">CALL US</span>
            <h3>Phone number</h3>
            <p>+234 907 311 6663</p>
            <a href="tel:+2349073116663">
              Call Ranadex <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <Mail />
            <span className="eyebrow">EMAIL US</span>
            <h3>Email address</h3>
            <p>rhizkid002@gmail.com</p>
            <a href="mailto:rhizkid002@gmail.com">
              Send an email <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="contact-cta">
          <h2>Have something in mind?</h2>
          <p>
            Let's turn your idea into something worth displaying.
          </p>

          <button
            className="gold-button"
            onClick={() =>
              whatsapp("Hello Ranadex Store, I would like to make an enquiry.")
            }
          >
            CHAT ON WHATSAPP <ArrowUpRight size={17} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <>
      <Header />

      {page === "home" && <Home />}
      {page === "shop" && <Shop />}
      {page === "cart" && <Cart />}
      {page === "checkout" && <Checkout />}
      {page === "custom" && <Custom />}
      {page === "about" && <About />}
      {page === "contact" && <Contact />}

      <Footer />
      <ProductModal />

      <a
        className="floating-whatsapp"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>
    </>
  );
}

export default App;
