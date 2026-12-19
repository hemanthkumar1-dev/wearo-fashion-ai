
export const categoriesByGender = {
  Men: [
    "All", "T-Shirts", "Formal Shirts", "Casual Shirts",
    "Polo Shirts", "Hoodies", "Sweatshirts", "Jackets",
    "Overshirts", "Jeans", "Trousers", "Joggers",
    "Shorts", "Ethnic Wear",
  ],

  Women: [
    "All", "Tops", "T-Shirts", "Shirts", "Dresses",
    "Jeans", "Trousers", "Skirts", "Kurtis", "Sarees",
    "Lehengas", "Co-ord Sets", "Ethnic Wear",
    "Hoodies", "Jackets",
  ],
};

const makeProduct = (
  id,
  name,
  price,
  category,
  gender,
  clothingType,
  image,
  tryOnAllowed = true
) => ({
  id,
  name,
  price,
  category,
  gender,
  clothingType,
  image: `${image}?auto=format&fit=crop&w=700&q=85`,
  tryOnAllowed,
});

export const products = [
  // ================= MEN COLLECTION =================

  makeProduct(101, "Essential Oversized Tee", 1299, "T-Shirts", "Men", "T-shirt", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"),
  makeProduct(102, "Vintage Graphic Tee", 1499, "T-Shirts", "Men", "T-shirt", "https://images.unsplash.com/photo-1503341504253-dff4815485f1"),

  makeProduct(103, "Executive White Formal Shirt", 1899, "Formal Shirts", "Men", "Formal shirt", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"),
  makeProduct(104, "Classic Blue Formal Shirt", 1999, "Formal Shirts", "Men", "Formal shirt", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"),

  makeProduct(105, "Relaxed Linen Casual Shirt", 1799, "Casual Shirts", "Men", "Casual shirt", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"),
  makeProduct(106, "Urban Printed Casual Shirt", 1699, "Casual Shirts", "Men", "Casual shirt", "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"),

  makeProduct(107, "Premium Classic Polo", 1499, "Polo Shirts", "Men", "Polo shirt", "https://images.unsplash.com/photo-1625910513520-bed0389ce32f"),
  makeProduct(108, "Modern Striped Polo", 1599, "Polo Shirts", "Men", "Polo shirt", "https://images.unsplash.com/photo-1627225924765-552d49cf47ad"),

  makeProduct(109, "Essential Street Hoodie", 2299, "Hoodies", "Men", "Hoodie", "https://images.unsplash.com/photo-1556821840-3a63f95609a7"),
  makeProduct(110, "Minimal Zip Hoodie", 2499, "Hoodies", "Men", "Hoodie", "https://images.unsplash.com/photo-1578681994506-b8f463449011"),

  makeProduct(111, "Classic Crewneck Sweatshirt", 1999, "Sweatshirts", "Men", "Sweatshirt", "https://images.unsplash.com/photo-1578587018452-892bacefd3f2"),
  makeProduct(112, "Urban Denim Jacket", 2999, "Jackets", "Men", "Jacket", "https://images.unsplash.com/photo-1544923246-77307dd654cb"),
  makeProduct(113, "Premium Utility Overshirt", 2199, "Overshirts", "Men", "Overshirt", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"),

  makeProduct(114, "Relaxed Fit Blue Denim", 2199, "Jeans", "Men", "Jeans", "https://images.unsplash.com/photo-1542272604-787c3835535d"),
  makeProduct(115, "Classic Black Denim", 2299, "Jeans", "Men", "Jeans", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"),
  makeProduct(116, "Tailored Formal Trousers", 1999, "Trousers", "Men", "Trousers", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"),
  makeProduct(117, "Everyday Comfort Joggers", 1499, "Joggers", "Men", "Joggers", "https://images.unsplash.com/photo-1552902865-b72c031ac5ea"),
  makeProduct(118, "Relaxed Summer Shorts", 999, "Shorts", "Men", "Shorts", "https://images.unsplash.com/photo-1591195853828-11db59a44f6b"),
  makeProduct(119, "Classic Festive Kurta", 2499, "Ethnic Wear", "Men", "Kurta", "https://images.unsplash.com/photo-1617137968427-85924c800a22"),
  makeProduct(321, "Men's Classic Black Pants", 1899, "Trousers", "Men", "Trousers", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"),

makeProduct(322, "Men's Everyday Trousers", 1799, "Trousers", "Men", "Trousers", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"),

makeProduct(323, "Men's Relaxed Blue Jeans", 2199, "Jeans", "Men", "Jeans", "https://images.unsplash.com/photo-1542272604-787c3835535d"),

makeProduct(324, "Men's Black Denim Jeans", 2299, "Jeans", "Men", "Jeans", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"),

  // ================= WOMEN COLLECTION =================

  // TOPS
  makeProduct(201, "Elegant Everyday Top", 1299, "Tops", "Women", "Top", "https://images.unsplash.com/photo-1551163943-3f6a855d1153"),
  makeProduct(202, "Minimal Chic Top", 1499, "Tops", "Women", "Top", "https://images.unsplash.com/photo-1564257577-1c4c7f6e7e9b"),
  makeProduct(213, "Soft Knit Everyday Top", 1399, "Tops", "Women", "Top", "https://images.unsplash.com/photo-1566206091558-7f218b696731"),
  makeProduct(214, "Elegant Evening Top", 1699, "Tops", "Women", "Top", "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc"),

  // T-SHIRTS AND SHIRTS
  makeProduct(203, "Essential Women's Tee", 999, "T-Shirts", "Women", "T-shirt", "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"),
  makeProduct(204, "Women's Classic White Shirt", 1799, "Shirts", "Women", "Shirt", "https://images.unsplash.com/photo-1598554747436-c9293d6a588f"),
  makeProduct(215, "Relaxed Blue Women's Shirt", 1699, "Shirts", "Women", "Shirt", "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3"),
  makeProduct(311, "Classic White Formal Shirt", 1899, "Formal Shirts", "Men", "Formal shirt", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"),

makeProduct(312, "Premium Office Shirt", 1999, "Formal Shirts", "Men", "Formal shirt", "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"),

makeProduct(313, "Slim Fit Formal Shirt", 1799, "Formal Shirts", "Men", "Formal shirt", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"),

makeProduct(314, "Everyday Casual Shirt", 1499, "Casual Shirts", "Men", "Casual shirt", "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"),

makeProduct(315, "Relaxed Linen Shirt", 1699, "Casual Shirts", "Men", "Casual shirt", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"),

makeProduct(316, "Weekend Casual Shirt", 1599, "Casual Shirts", "Men", "Casual shirt", "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"),

makeProduct(317, "Classic Polo Shirt", 1399, "Polo Shirts", "Men", "Polo shirt", "https://images.unsplash.com/photo-1625910513520-bed0389ce32f"),

makeProduct(318, "Premium Polo Shirt", 1599, "Polo Shirts", "Men", "Polo shirt", "https://images.unsplash.com/photo-1627225924765-552d49cf47ad"),

makeProduct(319, "Urban Street T-Shirt", 1299, "T-Shirts", "Men", "T-shirt", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"),

makeProduct(320, "Relaxed Graphic T-Shirt", 1499, "T-Shirts", "Men", "T-shirt", "https://images.unsplash.com/photo-1503341504253-dff4815485f1"),
// MEN'S BAGGY PANTS

makeProduct(325, "Men's Baggy Blue Jeans", 2499, "Baggy Pants", "Men", "Baggy pants", "https://images.unsplash.com/photo-1542272604-787c3835535d"),

makeProduct(326, "Men's Baggy Black Jeans", 2599, "Baggy Pants", "Men", "Baggy pants", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"),

makeProduct(327, "Men's Relaxed Baggy Pants", 1999, "Baggy Pants", "Men", "Baggy pants", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"),


  // DRESSES
  makeProduct(205, "Elegant Summer Dress", 2499, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1595777457583-95e059d581b8"),
  makeProduct(206, "Modern Party Dress", 2999, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1566174053879-31528523f8ae"),
  makeProduct(216, "Classic Floral Midi Dress", 2699, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"),
  makeProduct(217, "Minimal Black Dress", 2899, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1539008835657-9e8e9680c956"),
  makeProduct(301, "Floral Summer Maxi Dress", 2499, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"),

makeProduct(302, "Elegant Black Evening Dress", 2999, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1539008835657-9e8e9680c956"),

makeProduct(303, "Classic Party Wear Dress", 2799, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1566174053879-31528523f8ae"),

makeProduct(304, "Casual Day Out Dress", 1799, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1595777457583-95e059d581b8"),

makeProduct(305, "Floral Midi Dress", 2199, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"),

makeProduct(306, "Stylish Black Maxi Dress", 3299, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1539008835657-9e8e9680c956"),

makeProduct(307, "Elegant Celebration Dress", 3499, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1566174053879-31528523f8ae"),

makeProduct(308, "Everyday Summer Dress", 1999, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1595777457583-95e059d581b8"),

makeProduct(309, "Graceful Floral Dress", 2599, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446"),

makeProduct(310, "Premium Evening Gown", 3999, "Dresses", "Women", "Dress", "https://images.unsplash.com/photo-1539008835657-9e8e9680c956"),

  // BOTTOM WEAR
  makeProduct(207, "Women's Straight Fit Jeans", 1999, "Jeans", "Women", "Jeans", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"),
  makeProduct(208, "Women's Tailored Trousers", 1899, "Trousers", "Women", "Trousers", "https://images.unsplash.com/photo-1506629905607-d9e297d7f9a4"),
  makeProduct(209, "Elegant Midi Skirt", 1699, "Skirts", "Women", "Skirt", "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa"),
  makeProduct(218, "Classic Pleated Skirt", 1799, "Skirts", "Women", "Skirt", "https://images.unsplash.com/photo-1577900232427-18219b9166a0"),

  // KURTIS
  makeProduct(210, "Traditional Printed Kurti", 1799, "Kurtis", "Women", "Kurti", "https://images.unsplash.com/photo-1610030469983-98e550d6193c"),
  makeProduct(219, "Everyday Cotton Kurti", 1499, "Kurtis", "Women", "Kurti", "https://images.unsplash.com/photo-1583391733956-6c78276477e5"),
  makeProduct(220, "Elegant Long Kurti", 1999, "Kurtis", "Women", "Kurti", "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"),

  // SAREES
  makeProduct(221, "Classic Silk Saree", 3999, "Sarees", "Women", "Saree", "https://images.unsplash.com/photo-1610030469983-98e550d6193c"),
  makeProduct(222, "Elegant Festive Saree", 3499, "Sarees", "Women", "Saree", "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb"),
  makeProduct(223, "Traditional Designer Saree", 4599, "Sarees", "Women", "Saree", "https://images.unsplash.com/photo-1583391733981-849840f7e1a2"),

  // LEHENGAS
  makeProduct(224, "Festive Embroidered Lehenga", 5999, "Lehengas", "Women", "Lehenga", "https://images.unsplash.com/photo-1590736969955-71cc94901144"),
  makeProduct(225, "Elegant Celebration Lehenga", 6499, "Lehengas", "Women", "Lehenga", "https://images.unsplash.com/photo-1610030469983-98e550d6193c"),

  // CO-ORD SETS
  makeProduct(226, "Minimal Everyday Co-ord Set", 2299, "Co-ord Sets", "Women", "Co-ord set", "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3"),
  makeProduct(227, "Chic Summer Co-ord Set", 2499, "Co-ord Sets", "Women", "Co-ord set", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f"),

  // ETHNIC WEAR
  makeProduct(228, "Graceful Ethnic Suit Set", 2799, "Ethnic Wear", "Women", "Ethnic suit", "https://images.unsplash.com/photo-1610030469983-98e550d6193c"),

  // HOODIES AND JACKETS
  makeProduct(211, "Women's Oversized Hoodie", 2199, "Hoodies", "Women", "Hoodie", "https://images.unsplash.com/photo-1578681994506-b8f463449011"),
  makeProduct(212, "Women's Denim Jacket", 2799, "Jackets", "Women", "Jacket", "https://images.unsplash.com/photo-1544022613-e87ca75a784a"),
// Add these entries inside your existing products array.
// Sample INR prices. Images and product names are from DummyJSON.
// These are 10 distinct demo products, not 30 per category.

makeProduct(10083, "Blue & Black Check Shirt", 1599, "Casual Shirts", "Men", "Casual shirt", "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp", true),
makeProduct(10084, "Gigabyte Aorus Men Tshirt", 1599, "T-Shirts", "Men", "T-shirt", "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp", true),
makeProduct(10085, "Man Plaid Shirt", 1599, "Casual Shirts", "Men", "Casual shirt", "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp", true),
makeProduct(10086, "Man Short Sleeve Shirt", 1599, "Casual Shirts", "Men", "Casual shirt", "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp", true),
makeProduct(10087, "Men Check Shirt", 1599, "Casual Shirts", "Men", "Casual shirt", "https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp", true),
makeProduct(10177, "Black Women's Gown", 2799, "Dresses", "Women", "Dress", "https://cdn.dummyjson.com/product-images/womens-dresses/black-women's-gown/1.webp", true),
makeProduct(10178, "Corset Leather With Skirt", 2799, "Skirts", "Women", "Skirt", "https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/1.webp", false),
makeProduct(10179, "Corset With Black Skirt", 2799, "Skirts", "Women", "Skirt", "https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/1.webp", false),
makeProduct(10180, "Dress Pea", 2799, "Dresses", "Women", "Dress", "https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/1.webp", true),
makeProduct(10181, "Marni Red & Black Suit", 2799, "Co-ord Sets", "Women", "Co-ord set", "https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp", true),
  // PRIVACY-RESTRICTED PRODUCTS:
  // These can be browsed / added to wishlist or cart,
  // but must never be sent to AI Try-On.
  // Add any future innerwear products with tryOnAllowed=false.
];
