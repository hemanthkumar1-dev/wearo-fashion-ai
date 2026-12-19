import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  ArrowRight,
  Sparkles,
  UserRound,
  X,
  LoaderCircle,
  Download,
  Upload,
  Check,
  ArrowLeft,
  RefreshCw,
  Plus,
  Mic,
  Home,
  Camera,
  Shirt,
  Grid2X2,
} from "lucide-react";

import "./App.css";
import { products, categoriesByGender } from "./products";

const API_URL = "https://wearo-fashion-ai.onrender.com/api/tryon";

const restrictedPattern =
  /\b(bras?|bralette|pant(?:y|ies)|innerwear|underwear|lingerie|bikini|swimwear|swimsuit|intimate|nightwear|undergarments?|bathing suit|swim suit)\b/i;

function isTryOnAllowed(product) {
  if (!product) return false;
  if (product.tryOnAllowed === false) return false;

  const productText = [
    product.name,
    product.category,
    product.clothingType,
  ]
    .filter(Boolean)
    .join(" ");

  return !restrictedPattern.test(productText);
}

function formatPrice(price) {
  return `₹${Number(price || 0).toLocaleString("en-IN")}`;
}

function App() {
  const [page, setPage] = useState("home");
  const [category, setCategory] = useState("All");
  const [gender, setGender] = useState("All");
  const [search, setSearch] = useState("");
  const [showCatalog, setShowCatalog] = useState(false);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [photo, setPhoto] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [tryOnResult, setTryOnResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [credits, setCredits] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const [galleryCategory, setGalleryCategory] = useState("All");
  const [studioGender, setStudioGender] = useState("Men");
  const [selectedSize, setSelectedSize] = useState("M");

  const [personalPhoto, setPersonalPhoto] = useState(
    () => localStorage.getItem("fashionai_personal_photo") || ""
  );

  const [personalPhotoFile, setPersonalPhotoFile] = useState(null);

  const [personalizedLooks, setPersonalizedLooks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("wearo_personalized_looks") || "{}"
      );
    } catch {
      return {};
    }
  });

  const [batchGenerating, setBatchGenerating] = useState(false);
  const [batchProgress, setBatchProgress] = useState(0);
  const [personalizingProductId, setPersonalizingProductId] = useState(null);

  const shirtSizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const categories = useMemo(() => {
    if (gender === "Men" || gender === "Women") {
      return categoriesByGender[gender] || ["All"];
    }

    return ["All", ...new Set([
      ...(categoriesByGender.Men || []).filter((item) => item !== "All"),
      ...(categoriesByGender.Women || []).filter((item) => item !== "All"),
    ])];
  }, [gender]);

  const studioCategories = categoriesByGender[studioGender] || ["All"];

  useEffect(() => {
    localStorage.setItem(
      "wearo_personalized_looks",
      JSON.stringify(personalizedLooks)
    );
  }, [personalizedLooks]);

  useEffect(() => {
    if (!personalPhoto) {
      setPersonalPhotoFile(null);
      return;
    }

    fetch(personalPhoto)
      .then((response) => response.blob())
      .then((blob) => {
        setPersonalPhotoFile(
          new File([blob], "wearo-user-photo.jpg", {
            type: blob.type || "image/jpeg",
          })
        );
      })
      .catch(() => setPersonalPhotoFile(null));
  }, []);

 
const filteredProducts = useMemo(() => {
  return products.filter((product) => {
    const matchesGender =
      gender === "All" || product.gender === gender;

    const matchesCategory =
      category === "All" || product.category === category;

    const searchText = search.trim().toLowerCase();

    const productText =
      `${product.name} ${product.category} ${product.gender}`.toLowerCase();

    const searchAliases = {
      pants: ["trouser", "jean", "jogger", "pant"],
      pant: ["trouser", "jean", "jogger", "pant"],
      trousers: ["trouser", "pant"],
      jeans: ["jean", "pant"],
      shirt: ["shirt", "t-shirt", "polo", "formal", "casual"],
      tshirt: ["t-shirt", "tshirt", "tee"],
      top: ["top", "shirt", "t-shirt"],
      dress: ["dress", "gown"],
      footwear: ["shoes", "sneakers", "sandals"],
    };

    const aliases = searchAliases[searchText] || [searchText];

    const matchesSearch =
      !searchText ||
      aliases.some((word) => productText.includes(word));

    return matchesGender && matchesCategory && matchesSearch;
  });
}, [gender, category, search]);


  const studioProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesGender = product.gender === studioGender;
      const matchesCategory =
        galleryCategory === "All" ||
        product.category === galleryCategory;

      return (
        matchesGender &&
        matchesCategory &&
        isTryOnAllowed(product)
      );
    });
  }, [studioGender, galleryCategory]);

  const personalProducts = useMemo(() => {
    return products.filter(
      (product) =>
        product.gender === (gender === "Women" ? "Women" : "Men")
    );
  }, [gender]);

  const eligiblePersonalProducts = personalProducts.filter(
    isTryOnAllowed
  );

  function toggleWishlist(product) {
    setWishlist((current) => {
      const exists = current.some((item) => item.id === product.id);

      if (exists) {
        return current.filter((item) => item.id !== product.id);
      }

      return [...current, product];
    });
  }

  function addToBag(product) {
    setCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function showProducts(selectedCategory = "All") {
    setShowCatalog(true);
    setCategory(selectedCategory);
    setPage("home");

    setTimeout(() => {
      document
        .getElementById("new")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function openStudio(product = null) {
    if (product && !isTryOnAllowed(product)) {
      alert("This clothing category is not available for virtual try-on.");
      return;
    }

    setSelectedProduct(product);
    setStudioGender(
      product?.gender || (gender === "Women" ? "Women" : "Men")
    );
    setGalleryCategory(product?.category || "All");
    setTryOnResult("");
    setError("");
    setPage("studio");
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Please select an image smaller than 10 MB.");
      return;
    }

    setPhotoFile(file);
    setPhoto(URL.createObjectURL(file));
    setError("");
  }

  function selectProduct(product) {
    if (!isTryOnAllowed(product)) {
      setError("Virtual try-on is not available for this product.");
      return;
    }

    setSelectedProduct(product);
    setTryOnResult("");
    setError("");
  }

  async function generateTryOn(product = selectedProduct, personFile = photoFile) {
    if (!personFile) {
      setError("Please upload your photo first.");
      return;
    }

    if (!product) {
      setError("Please select a clothing item.");
      return;
    }

    if (!isTryOnAllowed(product)) {
      setError("This product is not eligible for virtual try-on.");
      return;
    }

    if (product.gender !== studioGender) {
      setError("Please select clothing from the selected gender collection.");
      return;
    }

    setLoading(true);
    setError("");
    setTryOnResult("");

    try {
      const formData = new FormData();

      formData.append("person", personFile);
      formData.append("productImage", product.image);
      formData.append("clothingType", product.category || "Clothing");
      formData.append("gender", studioGender);
      formData.append("productGender", product.gender);
      formData.append("productId", String(product.id));
      formData.append("productName", product.name);
      formData.append("productCategory", product.category || "");

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Try-on failed.");
      }

      const resultImage =
        data.result ||
        data.image ||
        data.image_url ||
        data.output ||
        data.result_url;

      if (!resultImage) {
        throw new Error("The server did not return a try-on image.");
      }

      setTryOnResult(resultImage);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
    async function handlePersonalPhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Please select an image smaller than 10 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 1600;

        let width = image.width;
        let height = image.height;

        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        const compressedPhoto = canvas.toDataURL("image/jpeg", 0.85);

        try {
          localStorage.setItem(
            "fashionai_personal_photo",
            compressedPhoto
          );

          setPersonalPhoto(compressedPhoto);
          setPersonalPhotoFile(file);
          setPhoto(compressedPhoto);
          setPhotoFile(file);
          setPersonalizedLooks({});
          setPage("personal-store");
        } catch {
          alert("Photo storage is full. Please use a smaller photo.");
        }
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  }

  function openPersonalWorld() {
    if (!personalPhoto) {
      setPage("personal-upload");
      return;
    }

    setPage("personal-store");
  }

  function changePersonalPhoto() {
    setPage("personal-upload");
  }

  function handlePersonalGenderSelect(selectedGender) {
    setGender(selectedGender);
    setStudioGender(selectedGender);
    setCategory("All");
    setGalleryCategory("All");
    setPage("personal-upload");
  }

  async function generateAllPersonalizedLooks() {
    if (!personalPhotoFile) {
      alert("Please upload your photo first.");
      setPage("personal-upload");
      return;
    }

    if (eligiblePersonalProducts.length === 0) {
      alert("No eligible products are available.");
      return;
    }

    setBatchGenerating(true);
    setBatchProgress(0);

    const updatedLooks = { ...personalizedLooks };
    let completed = 0;

    for (const product of eligiblePersonalProducts) {
      if (updatedLooks[product.id]) {
        completed++;
        setBatchProgress(
          Math.round((completed / eligiblePersonalProducts.length) * 100)
        );
        continue;
      }

      setPersonalizingProductId(product.id);

      try {
        const formData = new FormData();

        formData.append("person", personalPhotoFile);
        formData.append("productImage", product.image);
        formData.append("clothingType", product.category || "Clothing");
        formData.append("gender", product.gender);
        formData.append("productGender", product.gender);
        formData.append("productId", String(product.id));
        formData.append("productName", product.name);
        formData.append("productCategory", product.category || "");

        const response = await fetch(API_URL, {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Generation failed.");
        }

        const resultImage =
          data.result ||
          data.image ||
          data.image_url ||
          data.output ||
          data.result_url;

        if (resultImage) {
          updatedLooks[product.id] = resultImage;
          setPersonalizedLooks({ ...updatedLooks });
        }
      } catch (err) {
        console.error("Personalized look error:", err);
      }

      completed++;
      setBatchProgress(
        Math.round((completed / eligiblePersonalProducts.length) * 100)
      );
    }

    setPersonalizedLooks(updatedLooks);
    setPersonalizingProductId(null);
    setBatchGenerating(false);
  }

  function downloadPersonalLook(imageUrl, productName) {
    if (!imageUrl) return;

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${productName || "wearo-look"}.jpg`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function startVoiceSearch() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setSearch(spokenText);
      setShowCatalog(true);
      setPage("home");

      setTimeout(() => {
        document
          .getElementById("new")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    };

    recognition.onerror = () => {
      alert("Voice search could not hear you. Please try again.");
    };

    recognition.start();
  }

  function handleSearchSubmit(event) {
    event?.preventDefault();
    setPage("home");

    setTimeout(() => {
      document
        .getElementById("new")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function goHome() {
    setPage("home");
    setMenuOpen(false);
  }

  function goToAccount() {
    alert("Account section will be added soon.");
  }

  function removeFromCart(productId) {
    setCart((current) =>
      current.filter((item) => item.id !== productId)
    );
  }

  function updateCartQuantity(productId, amount) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: Math.max(1, item.quantity + amount),
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * item.quantity,
    0
  );

  function ProductCard({ product }) {
    const isWishlisted = wishlist.some(
      (item) => item.id === product.id
    );

    const allowed = isTryOnAllowed(product);

    return (
      <article className="product-card" key={product.id}>
        <div className="product-image">
          <img src={product.image} alt={product.name} loading="lazy" />

          <button
            className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
            aria-label="Add to wishlist"
          >
            <Heart
              size={19}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>

          {allowed && (
            <button
              className="quick-try-btn"
              onClick={() => openStudio(product)}
            >
              <Sparkles size={14} />
              Try On
            </button>
          )}
        </div>

        <div className="product-info">
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>

          <div className="product-bottom">
            <strong>{formatPrice(product.price)}</strong>

            <button
              className="add-btn"
              onClick={() => addToBag(product)}
              aria-label="Add to bag"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  function Header() {
    return (
      <header className="main-header">
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <button className="brand-logo" onClick={goHome}>
          WEARO<span>.</span>
        </button>

        <nav className={`desktop-nav ${menuOpen ? "show" : ""}`}>
          <button
            className={gender === "Men" ? "selected" : ""}
            onClick={() => {
              setGender("Men");
              setCategory("All");
              goHome();
            }}
          >
            Men
          </button>

          <button
            className={gender === "Women" ? "selected" : ""}
            onClick={() => {
              setGender("Women");
              setCategory("All");
              goHome();
            }}
          >
            Women
          </button>

          <button onClick={() => showProducts("All")}>
            Collections
          </button>

          <button onClick={() => openStudio()}>
            Virtual Try-On
          </button>
        </nav>

        <div className="header-actions">
          <button
            onClick={() => setPage("wishlist")}
            aria-label="Wishlist"
          >
            <Heart size={20} />
          </button>

          <button
            onClick={() => setPage("cart")}
            className="header-cart-button"
            aria-label="Shopping bag"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>

          <button
            onClick={goToAccount}
            aria-label="Account"
          >
            <UserRound size={20} />
          </button>
        </div>
      </header>
    );
  }
    function HomePage() {
    return (
      <main className="home-page">
       {/* HOME HERO SECTION */}
<section className="wearo-home">

  {/* SEARCH BAR */}
  <form
    className="wearo-search"
    onSubmit={handleSearchSubmit}
  >
    <Search size={22} />

    <input
      type="text"
      placeholder="Find your next look..."
      value={search}
      onFocus={() => setShowCatalog(true)}
      onChange={(event) => setSearch(event.target.value)}
    />

    <button
      type="button"
      className="wearo-mic"
      onClick={startVoiceSearch}
      aria-label="Voice search"
    >
      <Mic size={20} />
    </button>

    <button
      type="submit"
      className="wearo-search-btn"
      aria-label="Search"
    >
      <ArrowRight size={20} />
    </button>
  </form>

  {/* HERO CONTENT */}
  <div className="wearo-hero">
    <div className="wearo-hero-content">
      <h1>
        Dress Better.
        <br />
        <span>Feel Greater.</span>
      </h1>

      <p>Explore. Try. Express.</p>

      <button
        className="wearo-explore-btn"
        onClick={() => {
          setGender("All");
          setSearch("");
          showProducts("All");
        }}
      >
        Explore Now <ArrowRight size={16} />
      </button>
    </div>
  </div>

  {/* MEN AND WOMEN COLLECTIONS */}
  <div className="wearo-collections">

    <button
      className="wearo-collection-card"
      onClick={() => {
        setGender("Men");
        setSearch("");
        showProducts("All");
      }}
    >
      <img
        src={products.find((item) => item.id === 105)?.image}
        alt="Men's collection"
      />

      <span>
        Men's
        <br />
        Collection <ArrowRight size={16} />
      </span>
    </button>

    <button
      className="wearo-collection-card"
      onClick={() => {
        setGender("Women");
        setSearch("");
        showProducts("All");
      }}
    >
      <img
        src={products.find((item) => item.id === 205)?.image}
        alt="Women's collection"
      />

      <span>
        Women's
        <br />
        Collection <ArrowRight size={16} />
      </span>
    </button>

  </div>

  {/* PERSONAL FASHION WORLD */}
  <div className="wearo-personal-banner">

    <div className="wearo-banner-icon">
      <Shirt size={30} />
    </div>

    <div className="wearo-banner-text">
      <h3>Discover your personal fashion store</h3>
      <p>Upload your photo and explore your looks.</p>
    </div>

    <button onClick={openPersonalWorld}>
      Try Now <ArrowRight size={15} />
    </button>

  </div>

</section>
        {showCatalog && (
        <section className="products-section" id="new">
          <div className="section-heading">
            <div>
              <p className="section-kicker">THE WEARO EDIT</p>
              <h2>Explore pieces</h2>
            </div>

            <span className="product-count">
              {filteredProducts.length} items
            </span>
          </div>

          <div className="gender-filter">
            {["All", "Men", "Women"].map((item) => (
              <button
                key={item}
                className={gender === item ? "active" : ""}
                onClick={() => {
                  setGender(item);
                  setCategory("All");
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="category-strip">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="empty-message">
              <Search size={28} />
              <h3>No products found</h3>
              <p>Try another search or choose a different category.</p>
              <button
                className="light-button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setGender("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
        )}
      </main>
    );
  }

  function PersonalUploadPage() {
    return (
      <main className="personal-page">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} /> Back to home
        </button>

        <div className="personal-upload-card">
          <span className="section-kicker">MY FASHION WORLD</span>
          <h1>Let's make it yours.</h1>

          <p>
            Upload your photo and explore outfits with your own look.
          </p>

          <div className="personal-photo-preview">
            {personalPhoto ? (
              <img src={personalPhoto} alt="Your profile" />
            ) : (
              <div className="upload-placeholder">
                <Upload size={30} />
                <span>Your photo will appear here</span>
              </div>
            )}
          </div>

          <label className="dark-button upload-label">
            <Upload size={17} />
            Upload your photo
            <input
              type="file"
              accept="image/*"
              onChange={handlePersonalPhotoChange}
              hidden
            />
          </label>

          <div className="privacy-note">
            <Check size={15} />
            Your photo is used for your virtual styling experience.
          </div>
        </div>
      </main>
    );
  }

  function PersonalStorePage() {
    const selectedGender = gender === "Women" ? "Women" : "Men";

    return (
      <main className="personal-page personal-store-page">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} /> Back to home
        </button>

        <section className="personal-store-heading">
          <div className="personal-profile-photo">
            {personalPhoto && (
              <img src={personalPhoto} alt="Your profile" />
            )}
          </div>

          <div>
            <span className="section-kicker">YOUR PERSONAL STYLE SPACE</span>
            <h1>My Fashion World</h1>
            <p>Explore outfits with your own photo.</p>
          </div>

          <button
            className="text-button"
            onClick={changePersonalPhoto}
          >
            Change photo
          </button>
        </section>

        <div className="personal-store-toolbar">
          <div className="gender-filter">
            {["Men", "Women"].map((item) => (
              <button
                key={item}
                className={selectedGender === item ? "active" : ""}
                onClick={() => handlePersonalGenderSelect(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="dark-button"
            onClick={generateAllPersonalizedLooks}
            disabled={batchGenerating}
          >
            {batchGenerating ? (
              <>
                <LoaderCircle className="spin" size={17} />
                Creating {batchProgress}%
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Create my looks
              </>
            )}
          </button>
        </div>

        {batchGenerating && (
          <div className="batch-progress">
            <div style={{ width: `${batchProgress}%` }} />
          </div>
        )}

        <div className="personal-product-grid">
          {personalProducts.map((product) => {
            const look = personalizedLooks[product.id];
            const isGenerating =
              personalizingProductId === product.id;

            return (
              <article
                className="personal-product-card"
                key={product.id}
              >
                <div className="personal-product-image">
                  {look ? (
                    <img src={look} alt={`${product.name} on you`} />
                  ) : (
                    <img src={product.image} alt={product.name} />
                  )}

                  {look && (
                    <span className="personalized-tag">
                      <Check size={13} /> Your look
                    </span>
                  )}

                  {isGenerating && (
                    <div className="generating-overlay">
                      <LoaderCircle className="spin" size={25} />
                      <span>Creating your look...</span>
                    </div>
                  )}
                </div>

                <div className="personal-product-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <strong>{formatPrice(product.price)}</strong>

                  <div className="personal-product-actions">
                    {isTryOnAllowed(product) && (
                      <button
                        className="dark-button"
                        onClick={() => {
                          setStudioGender(selectedGender);
                          setSelectedProduct(product);
                          setPhoto(personalPhoto);
                          setPhotoFile(personalPhotoFile);
                          generateTryOn(product, personalPhotoFile);
                          setPage("studio");
                        }}
                      >
                        <Sparkles size={15} /> Try On
                      </button>
                    )}

                    {look && (
                      <button
                        className="light-button"
                        onClick={() =>
                          downloadPersonalLook(look, product.name)
                        }
                      >
                        <Download size={15} />
                      </button>
                    )}

                    <button
                      className="light-button"
                      onClick={() => addToBag(product)}
                    >
                      <ShoppingBag size={15} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    );
  }
    function StudioPage() {
    return (
      <main className="studio-page">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} /> Back to shopping
        </button>

        <div className="studio-heading">
          <span className="section-kicker">WEARO AI STUDIO</span>
          <h1>Virtual Try-On</h1>
          <p>Upload your photo and see how an outfit looks on you.</p>
        </div>

        <div className="studio-gender-filter">
          {["Men", "Women"].map((item) => (
            <button
              key={item}
              className={studioGender === item ? "active" : ""}
              onClick={() => {
                setStudioGender(item);
                setGalleryCategory("All");
                setSelectedProduct(null);
                setTryOnResult("");
                setError("");
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="studio-layout">
          <section className="studio-upload-panel">
            <h2>Your photo</h2>
            <p>Use a clear, front-facing photo for better results.</p>

            <div className="studio-photo-box">
              {photo ? (
                <img src={photo} alt="Uploaded person" />
              ) : (
                <div className="upload-placeholder">
                  <UserRound size={35} />
                  <span>Upload your photo</span>
                </div>
              )}
            </div>

            <label className="dark-button upload-label">
              <Upload size={17} />
              Choose photo
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                hidden
              />
            </label>

            {photo && (
              <button
                className="text-button"
                onClick={() => {
                  setPhoto("");
                  setPhotoFile(null);
                }}
              >
                Remove photo
              </button>
            )}

            <div className="size-selector">
              <span>Select size</span>
              <div>
                {shirtSizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? "active" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              className="dark-button studio-generate"
              onClick={() => generateTryOn()}
              disabled={loading || !photoFile || !selectedProduct}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={18} />
                  Creating your look...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Generate Try-On
                </>
              )}
            </button>

            {error && <p className="studio-error">{error}</p>}

            <p className="credits-note">
              Your photo is sent to the try-on service to generate the result.
            </p>
          </section>

          <section className="studio-selection-panel">
            <div className="studio-selection-heading">
              <div>
                <h2>Choose your outfit</h2>
                <p>Select an item from the collection.</p>
              </div>
            </div>

            <div className="studio-categories">
              {studioCategories.map((item) => (
                <button
                  key={item}
                  className={galleryCategory === item ? "active" : ""}
                  onClick={() => setGalleryCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="studio-product-list">
              {studioProducts.map((product) => (
                <button
                  key={product.id}
                  className={`studio-product ${
                    selectedProduct?.id === product.id ? "selected" : ""
                  }`}
                  onClick={() => selectProduct(product)}
                >
                  <img src={product.image} alt={product.name} />

                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.category}</small>
                    <b>{formatPrice(product.price)}</b>
                  </span>

                  {selectedProduct?.id === product.id && (
                    <Check size={18} />
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="studio-result-panel">
            <h2>Your result</h2>

            <div className="studio-result-box">
              {loading ? (
                <div className="result-placeholder">
                  <LoaderCircle className="spin" size={35} />
                  <p>Creating your look...</p>
                </div>
              ) : tryOnResult ? (
                <img src={tryOnResult} alt="Virtual try-on result" />
              ) : (
                <div className="result-placeholder">
                  <Sparkles size={35} />
                  <p>Your try-on result will appear here.</p>
                </div>
              )}
            </div>

            {tryOnResult && (
              <div className="result-actions">
                <a
                  className="dark-button"
                  href={tryOnResult}
                  download="wearo-tryon.jpg"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download size={16} /> Download
                </a>

                <button
                  className="light-button"
                  onClick={() => {
                    setTryOnResult("");
                    generateTryOn();
                  }}
                >
                  <RefreshCw size={16} /> Try again
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    );
  }

  function CartPage() {
    return (
      <main className="cart-page">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} /> Continue shopping
        </button>

        <div className="section-heading">
          <div>
            <span className="section-kicker">YOUR SELECTION</span>
            <h1>Shopping Bag</h1>
          </div>
          <span className="product-count">{cartCount} items</span>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={42} />
            <h2>Your bag is empty</h2>
            <p>Discover something you love and add it to your bag.</p>
            <button className="dark-button" onClick={goHome}>
              Explore products <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <p>{item.category}</p>
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)}</strong>

                    <div className="quantity-control">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <X size={18} />
                  </button>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order summary</h2>

              <div>
                <span>Subtotal</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="cart-total">
                <span>Total</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>

              <button
                className="dark-button checkout-button"
                onClick={() =>
                  alert("Checkout will be connected soon.")
                }
              >
                Continue to checkout <ArrowRight size={17} />
              </button>
            </aside>
          </div>
        )}
      </main>
    );
  }

  function WishlistPage() {
    return (
      <main className="products-section wishlist-page">
        <button className="back-button" onClick={goHome}>
          <ArrowLeft size={18} /> Back to home
        </button>

        <div className="section-heading">
          <div>
            <span className="section-kicker">SAVED FOR LATER</span>
            <h1>Your Wishlist</h1>
          </div>

          <span className="product-count">
            {wishlist.length} items
          </span>
        </div>

        {wishlist.length > 0 ? (
          <div className="product-grid">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-message">
            <Heart size={35} />
            <h3>Your wishlist is empty</h3>
            <p>Save the pieces you love and find them here.</p>
            <button className="dark-button" onClick={goHome}>
              Explore products
            </button>
          </div>
        )}
      </main>
    );
  }

  function BottomNavigation() {
    const navItems = [
      {
        label: "Home",
        icon: <Home size={20} />,
        action: goHome,
        active: page === "home",
      },
      {
        label: "Try-On",
        icon: <Camera size={20} />,
        action: () => openStudio(),
        active: page === "studio",
      },
      {
        label: "My World",
        icon: <Shirt size={20} />,
        action: openPersonalWorld,
        active:
          page === "personal-upload" || page === "personal-store",
      },
      {
        label: "Account",
        icon: <UserRound size={20} />,
        action: goToAccount,
        active: false,
      },
    ];

    return (
      <nav className="bottom-navigation">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={item.active ? "active" : ""}
            onClick={item.action}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    );
  }

  return (
    <div className="app">
      <Header />

      {page === "home" && HomePage()}
      {page === "personal-upload" && <PersonalUploadPage />}
      {page === "personal-store" && <PersonalStorePage />}
      {page === "studio" && <StudioPage />}
      {page === "cart" && <CartPage />}
      {page === "wishlist" && <WishlistPage />}

      <footer className="main-footer">
        <button className="brand-logo" onClick={goHome}>
          WEARO<span>.</span>
        </button>
        <p>Find your style. Make it yours.</p>
        <span>© {new Date().getFullYear()} WEARO</span>
      </footer>

      <BottomNavigation />
    </div>
  );
}

export default App;