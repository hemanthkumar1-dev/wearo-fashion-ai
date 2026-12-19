
export const categoriesByGender = {
  Men: [
    "All",
    "T-Shirts",
    "Formal Shirts",
    "Casual Shirts",
    "Polo Shirts",
    "Hoodies",
    "Sweatshirts",
    "Jackets",
    "Overshirts",
    "Jeans",
    "Trousers",
    "Joggers",
    "Shorts",
    "Ethnic Wear",
  ],

  Women: [
    "All",
    "Tops",
    "T-Shirts",
    "Shirts",
    "Dresses",
    "Jeans",
    "Trousers",
    "Skirts",
    "Kurtis",
    "Hoodies",
    "Jackets",
  ],
};

const makeProduct = (
  id,
  name,
  price,
  category,
  gender,
  clothingType,
  image
) => ({
  id,
  name,
  price,
  category,
  gender,
  clothingType,
  image: `${image}?auto=format&fit=crop&w=700&q=85`,
});

export const products = [

  // ================= MEN COLLECTION =================

  // T-SHIRTS

  makeProduct(
    101,
    "Essential Oversized Tee",
    1299,
    "T-Shirts",
    "Men",
    "T-shirt",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  ),

  makeProduct(
    102,
    "Vintage Graphic Tee",
    1499,
    "T-Shirts",
    "Men",
    "T-shirt",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1"
  ),

  // FORMAL SHIRTS

  makeProduct(
    103,
    "Executive White Formal Shirt",
    1899,
    "Formal Shirts",
    "Men",
    "Formal shirt",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  ),

  makeProduct(
    104,
    "Classic Blue Formal Shirt",
    1999,
    "Formal Shirts",
    "Men",
    "Formal shirt",
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  ),

  // CASUAL SHIRTS

  makeProduct(
    105,
    "Relaxed Linen Casual Shirt",
    1799,
    "Casual Shirts",
    "Men",
    "Casual shirt",
    "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  ),

  makeProduct(
    106,
    "Urban Printed Casual Shirt",
    1699,
    "Casual Shirts",
    "Men",
    "Casual shirt",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"
  ),

  // POLO SHIRTS

 
makeProduct(
  107,
  "Premium Classic Polo",
  1499,
  "Polo Shirts",
  "Men",
  "Polo shirt",
  "https://images.unsplash.com/photo-1625910513520-bed0389ce32f"
),


  makeProduct(
    108,
    "Modern Striped Polo",
    1599,
    "Polo Shirts",
    "Men",
    "Polo shirt",
    "https://images.unsplash.com/photo-1627225924765-552d49cf47ad"
  ),

  // HOODIES

  makeProduct(
    109,
    "Essential Street Hoodie",
    2299,
    "Hoodies",
    "Men",
    "Hoodie",
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
  ),

  makeProduct(
    110,
    "Minimal Zip Hoodie",
    2499,
    "Hoodies",
    "Men",
    "Hoodie",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011"
  ),

  // SWEATSHIRTS

  makeProduct(
    111,
    "Classic Crewneck Sweatshirt",
    1999,
    "Sweatshirts",
    "Men",
    "Sweatshirt",
    "https://images.unsplash.com/photo-1578587018452-892bacefd3f2"
  ),

  // JACKETS

  makeProduct(
    112,
    "Urban Denim Jacket",
    2999,
    "Jackets",
    "Men",
    "Jacket",
    "https://images.unsplash.com/photo-1544923246-77307dd654cb"
  ),

  // OVERSHIRTS

  makeProduct(
    113,
    "Premium Utility Overshirt",
    2199,
    "Overshirts",
    "Men",
    "Overshirt",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
  ),

  // JEANS

  makeProduct(
    114,
    "Relaxed Fit Blue Denim",
    2199,
    "Jeans",
    "Men",
    "Jeans",
    "https://images.unsplash.com/photo-1542272604-787c3835535d"
  ),

  makeProduct(
    115,
    "Classic Black Denim",
    2299,
    "Jeans",
    "Men",
    "Jeans",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  ),

  // TROUSERS

  makeProduct(
    116,
    "Tailored Formal Trousers",
    1999,
    "Trousers",
    "Men",
    "Trousers",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"
  ),

  // JOGGERS

  makeProduct(
    117,
    "Everyday Comfort Joggers",
    1499,
    "Joggers",
    "Men",
    "Joggers",
    "https://images.unsplash.com/photo-1552902865-b72c031ac5ea"
  ),

  // SHORTS

  makeProduct(
    118,
    "Relaxed Summer Shorts",
    999,
    "Shorts",
    "Men",
    "Shorts",
    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b"
  ),

  // ETHNIC WEAR

  makeProduct(
    119,
    "Classic Festive Kurta",
    2499,
    "Ethnic Wear",
    "Men",
    "Kurta",
    "https://images.unsplash.com/photo-1617137968427-85924c800a22"
  ),

  // ================= WOMEN COLLECTION =================

  // TOPS

  makeProduct(
    201,
    "Elegant Everyday Top",
    1299,
    "Tops",
    "Women",
    "Top",
    "https://images.unsplash.com/photo-1551163943-3f6a855d1153"
  ),

  makeProduct(
    202,
    "Minimal Chic Top",
    1499,
    "Tops",
    "Women",
    "Top",
    "https://images.unsplash.com/photo-1564257577-1c4c7f6e7e9b"
  ),

  // T-SHIRTS

  makeProduct(
    203,
    "Essential Women's Tee",
    999,
    "T-Shirts",
    "Women",
    "T-shirt",
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  ),

  // SHIRTS

  makeProduct(
    204,
    "Women's Classic White Shirt",
    1799,
    "Shirts",
    "Women",
    "Shirt",
    "https://images.unsplash.com/photo-1598554747436-c9293d6a588f"
  ),

  // DRESSES

  makeProduct(
    205,
    "Elegant Summer Dress",
    2499,
    "Dresses",
    "Women",
    "Dress",
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8"
  ),

  makeProduct(
    206,
    "Modern Party Dress",
    2999,
    "Dresses",
    "Women",
    "Dress",
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae"
  ),

  // JEANS

  makeProduct(
    207,
    "Women's Straight Fit Jeans",
    1999,
    "Jeans",
    "Women",
    "Jeans",
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  ),

  // TROUSERS

  makeProduct(
    208,
    "Women's Tailored Trousers",
    1899,
    "Trousers",
    "Women",
    "Trousers",
    "https://images.unsplash.com/photo-1506629905607-d9e297d7f9a4"
  ),

  // SKIRTS

  makeProduct(
    209,
    "Elegant Midi Skirt",
    1699,
    "Skirts",
    "Women",
    "Skirt",
    "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa"
  ),

  // KURTIS

  makeProduct(
    210,
    "Traditional Printed Kurti",
    1799,
    "Kurtis",
    "Women",
    "Kurti",
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
  ),

  // HOODIES

  makeProduct(
    211,
    "Women's Oversized Hoodie",
    2199,
    "Hoodies",
    "Women",
    "Hoodie",
    "https://images.unsplash.com/photo-1578681994506-b8f463449011"
  ),

  // JACKETS

  makeProduct(
    212,
    "Women's Denim Jacket",
    2799,
    "Jackets",
    "Women",
    "Jacket",
    "https://images.unsplash.com/photo-1544022613-e87ca75a784a"
  ),
];
