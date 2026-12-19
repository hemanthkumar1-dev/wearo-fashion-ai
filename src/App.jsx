
import { useEffect, useState } from "react";
import {
  Search, ShoppingBag, Heart, Menu, ArrowRight,
  Sparkles, UserRound, X, LoaderCircle, Download,
  Upload, Check, ArrowLeft, RefreshCw
} from "lucide-react";
import "./App.css";
import { products, categoriesByGender } from "./products";

const collections = [
  { title: "Casual Wear", subtitle: "EFFORTLESS EVERYDAY STYLE", category: "All", gender: "Men", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900" },
  { title: "Formal Edit", subtitle: "DRESSED TO IMPRESS", category: "Shirts", gender: "Men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900" },
  { title: "Streetwear", subtitle: "MAKE YOUR OWN RULES", category: "Hoodies", gender: "All", image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=900" },
  { title: "Summer Collection", subtitle: "LIGHT, FRESH & FREE", category: "Shirts", gender: "Women", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900" },
  { title: "Denim Edit", subtitle: "A TIMELESS CLASSIC", category: "Pants", gender: "All", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900" },
  { title: "Minimal Essentials", subtitle: "LESS BUT BETTER", category: "T-Shirts", gender: "All", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900" },
  { title: "Women's Edit", subtitle: "EXPRESS YOURSELF", category: "All", gender: "Women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900" },
  { title: "New Season", subtitle: "DISCOVER WHAT'S NEW", category: "All", gender: "All", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900" }
];

const shirtSizes = [
  { size: "S", label: "Close Fit" },
  { size: "M", label: "Regular Fit" },
  { size: "L", label: "Slightly Relaxed" },
  { size: "XL", label: "Relaxed Fit" }
];

function App() {
  const [page, setPage] = useState("home");
  const [category, setCategory] = useState("All");
  const [gender, setGender] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [tryOnResult, setTryOnResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [credits, setCredits] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryCategory, setGalleryCategory] = useState("Shirts");
  const [selectedSize, setSelectedSize] = useState("M");

  const [personalPhoto, setPersonalPhoto] = useState(
    () => localStorage.getItem("fashionai_personal_photo") || null
  );
  const [personalPhotoFile, setPersonalPhotoFile] = useState(null);
  const [personalizedLooks, setPersonalizedLooks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("fashionai_personalized_looks") || "{}"
      );
    } catch {
      return {};
    }
  });
  const [batchGenerating, setBatchGenerating] = useState(false);
  const [batchProgress, setBatchProgress] = useState(0);
  const [personalizingProductId, setPersonalizingProductId] = useState(null);

  const categories = [
    "All",
    ...(categoriesByGender[gender] || categoriesByGender.Men),
  ];

  useEffect(() => {
    if (!personalPhoto) {
      return;
    }

    fetch(personalPhoto)
      .then((response) => response.blob())
      .then((blob) => {
        setPersonalPhotoFile(
          new File([blob], "my-fashion-photo.jpg", {
            type: blob.type || "image/jpeg"
          })
        );
      })
      .catch(() => setPersonalPhotoFile(null));
  }, [personalPhoto]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "fashionai_personalized_looks",
        JSON.stringify(personalizedLooks)
      );
    } catch {
      console.warn("Could not save previews in browser storage.");
    }
  }, [personalizedLooks]);


 const filteredProducts = products.filter((product) => {
  const categoryMatch =
    category === "All" || product.category === category;

  const genderMatch =
    gender === "All" || product.gender === gender;

  const searchMatch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  return categoryMatch && genderMatch && searchMatch;
});

 
const studioProducts = products.filter((product) => {
  const categoryMatch =
    galleryCategory === "All" ||
    product.category === galleryCategory;

  return categoryMatch;
});

  const personalProducts = products.filter(
    (product) => gender === "All" || product.gender === gender
  );

  const toggleWishlist = (id) => {
    setWishlist((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  const addToBag = (product) => {
    setCart((old) => [...old, product]);
  };

  const showProducts = (cat = "All", gen = "All") => {
    setCategory(cat);
    setGender(gen);
    setPage("home");

    setTimeout(() => {
      document.getElementById("new")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  const openStudio = (product = null) => {
    setSelectedProduct(product);
    setTryOnResult(null);
    setError("");
    setGalleryCategory(product?.category || "Shirts");
    setSelectedSize("M");
    setPage("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP photo.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Please upload an image smaller than 10 MB.");
      return;
    }

    setPhotoFile(file);
    setPhoto(URL.createObjectURL(file));
    setTryOnResult(null);
    setError("");
    event.target.value = "";
  };

  const selectProduct = (product) => {
    setSelectedProduct(product);
    setTryOnResult(null);
    setError("");
  };

 
const generateTryOn = async () => {
  if (!photoFile) {
    setError("First upload your full-body photo.");
    return;
  }

  if (!selectedProduct) {
    setError("Please select a clothing item.");
    return;
  }

  if (
    gender !== "All" &&
    selectedProduct.gender !== gender
  ) {
    setError("This outfit does not match your selected collection. Please choose another outfit.");
    setTryOnResult(null);
    return;
  }

  if (!["Men", "Women"].includes(selectedProduct.gender)) {
    setError("Invalid product gender. Please select another outfit.");
    return;
  }

  setLoading(true);
  setError("");
  setTryOnResult(null);

  try {
    const formData = new FormData();

    formData.append("person", photoFile);
    formData.append(
      "productImage",
      selectedProduct.sizeImages?.[selectedSize] ||
        selectedProduct.image
    );
    formData.append("clothingType", selectedProduct.clothingType);
    formData.append("gender", selectedProduct.gender);
    formData.append("productGender", selectedProduct.gender);
    formData.append("productId", String(selectedProduct.id));

    const response = await fetch(
      "http://127.0.0.1:5000/api/tryon",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || data.message || "Try-on failed. Please try again."
      );
    }

    setTryOnResult(data.resultUrl);
    setCredits(data.creditsRemaining ?? null);
  } catch (err) {
    setError(err.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
};


 


const handlePersonalPhotoChange = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  if (!["Men", "Women"].includes(gender)) {
    setError("First select Men or Women.");
    event.target.value = "";
    return;
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    setError("Please upload JPG, PNG or WebP image.");
    event.target.value = "";
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    setError("Image size should be below 10 MB.");
    event.target.value = "";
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

      const compressedPhoto = canvas.toDataURL("image/jpeg", 0.82);

      try {
        localStorage.setItem(
          "fashionai_personal_photo",
          compressedPhoto
        );

        setPersonalPhoto(compressedPhoto);
        setPersonalPhotoFile(file);
        setPersonalizedLooks({});
        localStorage.removeItem("fashionai_personalized_looks");

        setPage("personal-store");
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch {
        setError("Storage full. Please upload a smaller photo.");
      }
    };

    image.onerror = () => setError("Could not read this image.");
    image.src = reader.result;
  };

  reader.onerror = () => setError("Could not read your photo.");
  reader.readAsDataURL(file);
  event.target.value = "";
};

const openPersonalWorld = () => {
  setError("");
  setPage("gender-selection");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const changePersonalPhoto = () => {
  setPage("personal-upload");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const handlePersonalGenderSelect = (selectedGender) => {
  if (!["Men", "Women"].includes(selectedGender)) return;

  setGender(selectedGender);
  setError("");

  if (personalPhoto) {
    setPage("personal-store");
  } else {
    setPage("personal-upload");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

const generateAllPersonalizedLooks = async () => {
  if (!["Men", "Women"].includes(gender)) {
    setError("Please select MEN or WOMEN collection.");
    return;
  }

  if (!personalPhotoFile) {
    setError("Your photo is loading. Please wait and try again.");
    return;
  }

  const genderProducts = products.filter(
    (product) => product.gender === gender
  );

  const missingProducts = genderProducts.filter(
    (product) => !personalizedLooks[product.id]
  );

  if (missingProducts.length === 0) {
    setError("All looks in your selected collection are generated.");
    return;
  }

  setBatchGenerating(true);
  setBatchProgress(genderProducts.length - missingProducts.length);
  setError("");

  try {
    for (const product of missingProducts) {
      setPersonalizingProductId(product.id);

      const formData = new FormData();

      formData.append("person", personalPhotoFile);
      formData.append("productImage", product.image);
      formData.append("clothingType", product.clothingType);
      formData.append("gender", gender);
      formData.append("productGender", product.gender);
      formData.append("productId", String(product.id));

      const response = await fetch(
        "http://127.0.0.1:5000/api/tryon",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          `${product.name}: ${
            data.error || data.message || "Generation failed"
          }`
        );
      }

      setPersonalizedLooks((old) => {
        const updated = {
          ...old,
          [product.id]: data.resultUrl
        };

        try {
          localStorage.setItem(
            "fashionai_personalized_looks",
            JSON.stringify(updated)
          );
        } catch {
          console.warn("Could not save generated looks locally.");
        }

        return updated;
      });

      setCredits(data.creditsRemaining ?? null);
      setBatchProgress((old) => old + 1);
    }
  } catch (err) {
    setError(
      `${err.message}. Completed looks are saved. Press again to continue.`
    );
  } finally {
    setBatchGenerating(false);
    setPersonalizingProductId(null);
  }
};


  const downloadPersonalLook = async (imageUrl, productName) => {
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `${productName.replace(/\s+/g, "-")}-my-look.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  const ProductCard = ({ product }) => (
    <div className="product-card" key={product.id}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <button
          className="wishlist-btn"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Add to wishlist"
        >
          <Heart
            size={18}
            fill={wishlist.includes(product.id) ? "#111" : "none"}
          />
        </button>

        <button
          className="quick-try-btn"
          onClick={() => openStudio(product)}
        >
          <Sparkles size={14} /> TRY ON
        </button>
      </div>

      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>₹{product.price.toLocaleString("en-IN")}</p>
        </div>

        <button
          className="add-btn"
          onClick={() => addToBag(product)}
        >
          ADD +
        </button>
      </div>
    </div>
  );

  const Header = () => (
    <header className="main-header">
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Open menu"
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <button
        className="brand-logo"
        onClick={() => setPage("home")}
      >
        WEAR<span>O</span>
      </button>

      <nav className="desktop-nav">
        <button onClick={() => showProducts("All", "Men")}>MEN</button>
        <button onClick={() => showProducts("All", "Women")}>WOMEN</button>
        <button onClick={() => showProducts("All", "All")}>COLLECTIONS</button>
        <button onClick={() => openStudio()}>VIRTUAL TRY-ON</button>
      </nav>

      <div className="header-actions">
        <div className="search-box">
          <Search size={17} />
          <input
            placeholder="Search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage("home");
            }}
          />
        </div>

        <button onClick={() => setPage("home")} aria-label="Wishlist">
          <Heart size={20} />
          {wishlist.length > 0 && <small>{wishlist.length}</small>}
        </button>

        <button onClick={() => setPage("cart")} aria-label="Shopping bag">
          <ShoppingBag size={20} />
          <small>{cart.length}</small>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <button onClick={() => showProducts("All", "Men")}>MEN</button>
          <button onClick={() => showProducts("All", "Women")}>WOMEN</button>
          <button onClick={() => openStudio()}>VIRTUAL TRY-ON</button>
          <button onClick={openPersonalWorld}>MY FASHION WORLD</button>
        </div>
      )}
    </header>
  );

  const Footer = () => (
    <footer className="main-footer">
      <div className="footer-brand">
        WEAR<span>O</span>
        <p>Style is personal. Make it yours.</p>
      </div>

      <div className="footer-links">
        <button onClick={() => setPage("home")}>HOME</button>
        <button onClick={() => openStudio()}>VIRTUAL TRY-ON</button>
        <button onClick={openPersonalWorld}>MY FASHION WORLD</button>
      </div>

      <p className="footer-copy">
        © 2026 WEARO. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );

  return (
    <div className="app">
      {Header()}

      {page === "home" && (
        <>
          <section className="hero-section">
            <div className="hero-content">
              <span className="eyebrow">THE NEW SEASON / 2026</span>
              <h1>DRESS LIKE<br /><em>YOU MEAN IT.</em></h1>
              <p>
                Discover pieces that speak your style.
                Fashion made personal.
              </p>
              <button
                className="dark-button"
                onClick={() => showProducts("All", "All")}
              >
                EXPLORE COLLECTION <ArrowRight size={16} />
              </button>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400"
                alt="Fashion collection"
              />
              <span className="hero-image-caption">
                NEW SEASON / NEW ATTITUDE
              </span>
            </div>
          </section>

          <section className="category-strip">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => showProducts(item, "All")}
              >
                {item}
              </button>
            ))}
          </section>

          <section className="collections-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CURATED FOR YOU</span>
                <h2>Explore Collections</h2>
              </div>
              <button onClick={() => showProducts("All", "All")}>
                VIEW ALL <ArrowRight size={15} />
              </button>
            </div>

            <div className="collection-grid">
              {collections.map((item, index) => (
                <button
                  className="collection-card"
                  key={item.title}
                  onClick={() => showProducts(item.category, item.gender)}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="collection-overlay">
                    <span>0{index + 1} / {item.subtitle}</span>
                    <h3>{item.title}</h3>
                    <span className="collection-explore">
                      EXPLORE <ArrowRight size={14} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="editorial-strip">
            <div>
              <span className="eyebrow">THE WEARO EDIT</span>
              <h2>
                Style is not what you wear.
                <br />
                <em>It's how you wear it.</em>
              </h2>
            </div>
            <p>
              Thoughtfully selected fashion for every version of you.
              Discover your next favourite look.
            </p>
          </section>

          <section className="products-section" id="new">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE LATEST DROP</span>
                <h2>New Arrivals</h2>
              </div>
              <button onClick={() => showProducts("All", "All")}>
                SHOP ALL <ArrowRight size={15} />
              </button>
            </div>

            <div className="product-grid">
              {filteredProducts.map((product) =>
                ProductCard({ product })
              )}
            </div>

            {filteredProducts.length === 0 && (
              <p className="empty-message">No products found.</p>
            )}
          </section>

          <section className="best-sellers-section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CUSTOMER FAVOURITES</span>
                <h2>Best Sellers</h2>
              </div>
            </div>

            <div className="product-grid">
              {products.slice(4, 8).map((product) =>
                ProductCard({ product })
              )}
            </div>
          </section>

          <section className="trending-section">
            <div className="trending-image">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200"
                alt="Trending fashion"
              />
            </div>

            <div className="trending-content">
              <span className="eyebrow">TRENDING NOW</span>
              <h2>Find your<br /><em>own rhythm.</em></h2>
              <p>
                The right outfit doesn't just change your look.
                It changes how you feel.
              </p>
              <button
                className="dark-button"
                onClick={() => showProducts("All", "All")}
              >
                DISCOVER MORE <ArrowRight size={16} />
              </button>
            </div>
          </section>

          <section className="ai-banner">
            <span className="eyebrow">THE FUTURE OF FASHION</span>
            <h2>YOUR STYLE,<br /><em>YOUR WAY.</em></h2>
            <p>See it on you. Before you buy.</p>
            <button
              className="light-button"
              onClick={() => openStudio()}
            >
              TRY VIRTUAL FITTING <Sparkles size={15} />
            </button>
          </section>

          <section className="personal-world-banner">
            <div className="personal-world-content">
              <span className="eyebrow">YOUR FASHION. YOUR FACE.</span>
              <h2>Become<br /><em>the model.</em></h2>
              <p>
                Your photo. Your style. Your personal fashion store.
                Explore clothes with your own look.
              </p>
              <button
                className="dark-button"
                onClick={openPersonalWorld}
              >
                ENTER MY FASHION WORLD <ArrowRight size={16} />
              </button>
            </div>

            <div className="personal-world-visual">
              {personalPhoto ? (
                <img src={personalPhoto} alt="Your personal model" />
              ) : (
                <>
                  <UserRound size={65} strokeWidth={1} />
                  <span>YOUR PHOTO. YOUR STYLE.</span>
                </>
              )}
            </div>
          </section>
        </>
      )}

      {page === "gender-selection" && (
        <main className="personal-page">
          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            <ArrowLeft size={17} /> BACK TO STORE
          </button>

          <div className="personal-upload-card">
            <span className="eyebrow">WELCOME TO WEARO</span>

            <h1>
              Choose your<br />
              <em>collection.</em>
            </h1>

            <p>
              Select your collection to create a fashion world
              personalized just for you.
            </p>

            <div className="gender-choice-buttons">
              <button
                className="dark-button"
                onClick={() => handlePersonalGenderSelect("Men")}
              >
                MEN
              </button>

              <button
                className="light-button"
                onClick={() => handlePersonalGenderSelect("Women")}
              >
                WOMEN
              </button>
            </div>
          </div>
        </main>
      )}


      {page === "personal-upload" && (
        <main className="personal-page">
          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            <ArrowLeft size={17} /> BACK TO STORE
          </button>

          <div className="personal-upload-card">
            <span className="eyebrow">YOUR PERSONAL FASHION WORLD</span>
            <h1>First, meet<br /><em>your model.</em></h1>

            <p>
              Upload a clear full-body photo. We'll use your photo
              to create personalized clothing previews.
            </p>

            <label className="personal-upload-box">
              <Upload size={35} strokeWidth={1.2} />
              <strong>UPLOAD YOUR FULL-BODY PHOTO</strong>
              <span>JPG, PNG or WebP · Maximum 10 MB</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePersonalPhotoChange}
              />
            </label>

            {personalPhoto && (
              <div className="existing-photo">
                <img src={personalPhoto} alt="Previously uploaded" />
                <span>Your previous photo is saved.</span>
              </div>
            )}

            {error && <p className="studio-error">{error}</p>}

            <p className="upload-note">
              Use a clear, well-lit photo where your outfit and body
              are visible.
            </p>
          </div>
        </main>
      )}
    {page === "personal-store" && (
  <main className="personal-page">
    <button
      className="back-button"
      onClick={() => setPage("home")}
    >
      <ArrowLeft size={17} /> BACK TO MAIN STORE
    </button>

    <div className="personal-store-heading">
      <div>
        <span className="eyebrow">
          YOUR PERSONAL {gender.toUpperCase()} COLLECTION
        </span>
        <h1>Your world.<br /><em>Your style.</em></h1>
        <p>
          Every outfit, personalized with your photo.
          Your own fashion collection.
        </p>
      </div>

      <div className="personal-profile-photo">
        {personalPhoto && (
          <img src={personalPhoto} alt="Your profile" />
        )}
        <button onClick={changePersonalPhoto}>
          CHANGE PHOTO
        </button>
      </div>
    </div>

    {error && (
      <div className="personal-error">
        {error}
        <button onClick={() => setError("")}>×</button>
      </div>
    )}

    <div className="personal-store-toolbar">
      <span>
        {personalProducts.filter(
          (product) => personalizedLooks[product.id]
        ).length} / {personalProducts.length} PERSONALIZED LOOKS
      </span>

      {credits !== null && (
        <span>{credits} CREDITS LEFT</span>
      )}
    </div>

    <div className="personal-batch-action">
      <button
        className="dark-button"
        onClick={generateAllPersonalizedLooks}
        disabled={batchGenerating || personalProducts.length === 0}
      >
        {batchGenerating ? (
          <>
            <LoaderCircle size={17} className="spin" />
            CREATING YOUR STORE...
          </>
        ) : (
          <>
            <Sparkles size={17} />
            CREATE MY PERSONAL STORE
          </>
        )}
      </button>

      {batchGenerating && (
        <p>
          Creating your looks: {batchProgress} / {personalProducts.length}
        </p>
      )}
    </div>

    <div className="personal-product-grid">
      {personalProducts.map((product) => {
        const generatedImage = personalizedLooks[product.id];
        const isGenerating =
          personalizingProductId === product.id;

        return (
          <article
            className="personal-product-card"
            key={product.id}
          >
            <div className="personal-product-image">
              {generatedImage ? (
                <>
                  <img
                    src={generatedImage}
                    alt={product.name}
                  />

                  <span className="personalized-tag">
                    YOUR LOOK
                  </span>

                  <button
                    className="personal-save-btn"
                    onClick={() =>
                      downloadPersonalLook(
                        generatedImage,
                        product.name
                      )
                    }
                  >
                    <Download size={14} /> SAVE MY LOOK
                  </button>
                </>
              ) : (
                <div className="personal-image-placeholder">
                  {isGenerating ? (
                    <LoaderCircle size={35} className="spin" />
                  ) : (
                    <UserRound size={35} />
                  )}

                  <span>
                    {isGenerating
                      ? "CREATING YOUR LOOK..."
                      : "YOUR PERSONAL LOOK"}
                  </span>
                </div>
              )}
            </div>

            <div className="personal-product-info">
              <h3>{product.name}</h3>
              <p>₹{product.price.toLocaleString("en-IN")}</p>

              <button
                className="personal-add-bag"
                onClick={() => addToBag(product)}
              >
                ADD TO BAG
              </button>
            </div>
          </article>
        );
      })}
    </div>

    {personalProducts.length === 0 && (
      <p className="personal-error">
        No products available in this collection yet.
      </p>
    )}
  </main>
)}

{page === "studio" && (
  <main className="studio-page">
    <button
      className="back-button"
      onClick={() => setPage("home")}
    >
      <ArrowLeft size={17} /> BACK TO STORE
    </button>

    <div className="studio-heading">
      <span className="eyebrow">WEARO AI STUDIO</span>
      <h1>Your style.<br /><em>Your reflection.</em></h1>
      <p>Upload your photo and explore your next look.</p>
    </div>

    <div className="studio-layout">
      <section className="studio-upload-panel">
        <h3>01 / YOUR PHOTO</h3>

        <label className="studio-photo-box">
          {photo ? (
            <img src={photo} alt="Your uploaded photo" />
          ) : (
            <>
              <Upload size={35} />
              <strong>UPLOAD YOUR PHOTO</strong>
              <span>JPG, PNG or WebP</span>
            </>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
          />
        </label>

        {photo && (
          <button
            className="text-button"
            onClick={() => {
              setPhoto(null);
              setPhotoFile(null);
              setTryOnResult(null);
            }}
          >
            REMOVE PHOTO
          </button>
        )}

        <h3>02 / SELECT YOUR OUTFIT</h3>

        <div className="studio-categories">
          {categories.map((item) => (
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
              className={
                selectedProduct?.id === product.id
                  ? "studio-product selected"
                  : "studio-product"
              }
              onClick={() => selectProduct(product)}
            >
              <img src={product.image} alt={product.name} />

              <span>
                <strong>{product.name}</strong>
                <small>
                  ₹{product.price.toLocaleString("en-IN")}
                </small>
              </span>

              {selectedProduct?.id === product.id && (
                <Check size={17} />
              )}
            </button>
          ))}
        </div>

        {selectedProduct?.sizeImages && (
          <div className="size-selector">
            <h3>SELECT SIZE</h3>

            <div>
              {shirtSizes.map((item) => (
                <button
                  key={item.size}
                  className={selectedSize === item.size ? "active" : ""}
                  onClick={() => setSelectedSize(item.size)}
                >
                  {item.size}
                </button>
              ))}
            </div>

            <p>
              {shirtSizes.find(
                (item) => item.size === selectedSize
              )?.label}
            </p>
          </div>
        )}

        {error && <p className="studio-error">{error}</p>}

        <button
          className="dark-button studio-generate"
          onClick={generateTryOn}
          disabled={loading}
        >
          {loading ? (
            <>
              <LoaderCircle size={17} className="spin" />
              GENERATING YOUR LOOK...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              GENERATE MY LOOK
            </>
          )}
        </button>

        {credits !== null && (
          <p className="credits-note">
            {credits} credits remaining
          </p>
        )}
      </section>

      <section className="studio-result-panel">
        <h3>03 / YOUR RESULT</h3>

        <div className="studio-result-box">
          {tryOnResult ? (
            <img
              src={tryOnResult}
              alt="Your virtual try-on result"
            />
          ) : (
            <div className="result-placeholder">
              <Sparkles size={40} strokeWidth={1} />
              <h3>Your look will appear here</h3>
              <p>
                Upload your photo, choose an outfit and
                generate your personalized preview.
              </p>
            </div>
          )}
        </div>

        {tryOnResult && (
          <div className="result-actions">
            <button
              className="dark-button"
              onClick={() =>
                downloadPersonalLook(
                  tryOnResult,
                  selectedProduct?.name || "my-look"
                )
              }
            >
              <Download size={15} /> SAVE LOOK
            </button>

            <button
              className="light-button"
              onClick={generateTryOn}
              disabled={loading}
            >
              <RefreshCw size={15} /> TRY AGAIN
            </button>
          </div>
        )}
      </section>
    </div>
  </main>
)}

{page === "cart" && (
  <main className="cart-page">
    <button
      className="back-button"
      onClick={() => setPage("home")}
    >
      <ArrowLeft size={17} /> CONTINUE SHOPPING
    </button>

    <div className="section-heading">
      <div>
        <span className="eyebrow">YOUR SELECTION</span>
        <h2>Shopping Bag</h2>
      </div>
    </div>

    {cart.length === 0 ? (
      <div className="empty-cart">
        <ShoppingBag size={45} strokeWidth={1} />
        <h3>Your bag is waiting.</h3>
        <p>Discover something you'll love.</p>

        <button
          className="dark-button"
          onClick={() => setPage("home")}
        >
          EXPLORE COLLECTION
        </button>
      </div>
    ) : (
      <div className="cart-content">
        <div className="cart-items">
          {cart.map((product, index) => (
            <div
              className="cart-item"
              key={`${product.id}-${index}`}
            >
              <img src={product.image} alt={product.name} />

              <div>
                <h3>{product.name}</h3>
                <p>₹{product.price.toLocaleString("en-IN")}</p>

                <button
                  className="text-button"
                  onClick={() =>
                    setCart((old) =>
                      old.filter(
                        (_, itemIndex) => itemIndex !== index
                      )
                    )
                  }
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>ORDER SUMMARY</h3>

          <p>
            Items ({cart.length})
            <strong>
              ₹{cart.reduce(
                (sum, item) => sum + item.price,
                0
              ).toLocaleString("en-IN")}
            </strong>
          </p>

          <p>
            Delivery <strong>Calculated at checkout</strong>
          </p>

          <button
            className="dark-button"
            onClick={() =>
              alert("Checkout will be connected in a future update.")
            }
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    )}
  </main>
)}

{Footer()}
</div>
);
}


export default App;

