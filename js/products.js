var products = {
  masala: {
    id: "masala",
    name: "Masala Powders",
    nameTa: "\u0BAE\u0B9A\u0BBE\u0BB2\u0BBE \u0BAA\u0BCA\u0B9F\u0BBF\u0B95\u0BB3\u0BCD",
    banner: "Premium quality masala powders made from fresh spices",
    bannerTa: "\u0BAA\u0BC1\u0BA4\u0BBF\u0BAF \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE\u0BAA\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0B9F\u0BCD\u0B95\u0BB3\u0BBF\u0BB2\u0BCD \u0B87\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BC1 \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F \u0B89\u0BA4\u0BCD\u0BA4\u0BAE \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE \u0BAA\u0BCA\u0B9F\u0BBF\u0B95\u0BB3\u0BCD",
    products: [
      { id: 1, name: "Idli Podi", nameTa: "\u0B87\u0B9F\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Traditional idli podi with roasted gram dal and spices", descTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BAE\u0BC1\u0BB1\u0BC8\u0BAF\u0BBF\u0BB2\u0BCD \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F \u0B87\u0B9F\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", image: "idli-podi.jpg", weight: "250g", price: "\u20B945", avail: true },
      { id: 2, name: "Sambar Powder", nameTa: "\u0B9A\u0BBE\u0BAE\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Aromatic sambar powder with authentic spice blend", descTa: "\u0BAE\u0BA3\u0BAE\u0BCD \u0BAE\u0BBF\u0B95\u0BCD\u0B95 \u0B9A\u0BBE\u0BAE\u0BCD\u0BAA\u0BBE\u0BB0\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", image: "sambar.jpg", weight: "250g", price: "\u20B950", avail: true },
      { id: 3, name: "Rasam Powder", nameTa: "\u0BB0\u0B9A\u0BAE\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Tangy and aromatic rasam powder mix", descTa: "\u0BAA\u0BC1\u0BB3\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1\u0BAE\u0BCD \u0BAE\u0BA3\u0BAE\u0BC1\u0BAE\u0BCD \u0B95\u0BCA\u0BA3\u0BCD\u0B9F \u0BB0\u0B9A\u0BAE\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", image: "rasam.jpg", weight: "200g", price: "\u20B940", avail: true },
      { id: 4, name: "Turmeric Powder", nameTa: "\u0BAE\u0B9E\u0BCD\u0B9A\u0BB3\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Pure turmeric powder with natural curcumin", descTa: "\u0B87\u0BAF\u0BB1\u0BCD\u0B95\u0BC8 \u0BAE\u0B9E\u0BCD\u0B9A\u0BB3\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", image: "turmeric-powder.jpg", weight: "200g", price: "\u20B960", avail: true },
      { id: 5, name: "Pepper Powder", nameTa: "\u0BAE\u0BBF\u0BB3\u0B95\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Pure ground pepper powder", descTa: "\u0BA4\u0BC2\u0BAF \u0BAE\u0BBF\u0BB3\u0B95\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", image: "pepper-powder.jpg", weight: "100g", price: "\u20B980", avail: true },
      { id: 6, name: "Chicken Masala", nameTa: "\u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BA9\u0BCD \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE", desc: "Rich flavorful chicken masala blend", descTa: "\u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BBE\u0BA9 \u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BA9\u0BCD \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE", image: "chicken-masala.jpg", weight: "250g", price: "\u20B970", avail: true },
      { id: 7, name: "Mutton Masala", nameTa: "\u0BAE\u0B9F\u0BCD\u0B9F\u0BA9\u0BCD \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE", desc: "Traditional mutton masala with aromatic spices", descTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BAE\u0B9F\u0BCD\u0B9F\u0BA9\u0BCD \u0BAE\u0B9A\u0BBE\u0BB2\u0BBE", image: "mutton-masala.jpg", weight: "250g", price: "\u20B980", avail: true },
      { id: 8, name: "Chilli Powder", nameTa: "\u0BAE\u0BBF\u0BB3\u0B95\u0BBE\u0BAF\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Pure red chilli powder", descTa: "\u0BA4\u0BC2\u0BAF \u0BAE\u0BBF\u0BB3\u0B95\u0BBE\u0BAF\u0BCD \u0BAA\u0BCA\u0B9F\u0BBF", image: "chilli-powder.jpg", weight: "200g", price: "\u20B960", avail: true },
      { id: 9, name: "Coriander Powder", nameTa: "\u0B95\u0BCA\u0BA4\u0BCD\u0BA4\u0BAE\u0BB2\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Fresh ground coriander powder", descTa: "\u0BAA\u0BC1\u0BA4\u0BBF\u0BAF \u0B95\u0BCA\u0BA4\u0BCD\u0BA4\u0BAE\u0BB2\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", image: "coriander-powder.jpg", weight: "200g", price: "\u20B950", avail: true }
    ]
  },
  pickles: {
    id: "pickles",
    name: "Pickles",
    nameTa: "\u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD\u0B95\u0BB3\u0BCD",
    banner: "Traditional pickles made with authentic recipes",
    bannerTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BC1\u0B9F\u0BA9\u0BCD \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD\u0B95\u0BB3\u0BCD",
    products: [
      { id: 10, name: "Mango Pickle", nameTa: "\u0BAE\u0BBE\u0B99\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Tangy mango pickle made with traditional recipe", descTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BAE\u0BC1\u0BB1\u0BC8\u0BAF\u0BBF\u0BB2\u0BCD \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F \u0BAE\u0BBE\u0B99\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "pickle.jpg", weight: "500g", price: "\u20B999", avail: true },
      { id: 11, name: "Lemon Pickle", nameTa: "\u0B8E\u0BB2\u0BC1\u0BAE\u0BBF\u0B9A\u0BCD\u0B9A\u0BC8 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Zesty lemon pickle with authentic spices", descTa: "\u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BBE\u0BA9 \u0B8E\u0BB2\u0BC1\u0BAE\u0BBF\u0B9A\u0BCD\u0B9A\u0BC8 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "lemon-pickle.jpg", weight: "500g", price: "\u20B989", avail: true },
      { id: 12, name: "Garlic Pickle", nameTa: "\u0BAA\u0BC2\u0BA3\u0BCD\u0B9F\u0BC1 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Spicy garlic pickle with traditional masala", descTa: "\u0B95\u0BBE\u0BB0\u0BAE\u0BBE\u0BA9 \u0BAA\u0BC2\u0BA3\u0BCD\u0B9F\u0BC1 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "garlic-pickle.jpg", weight: "500g", price: "\u20B9109", avail: true },
      { id: 13, name: "Tomato Pickle", nameTa: "\u0BA4\u0B95\u0BCD\u0B95\u0BBE\u0BB3\u0BBF \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Homestyle tomato pickle with tangy taste", descTa: "\u0BAA\u0BC1\u0BB3\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1 \u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BC1\u0B9F\u0BA9\u0BCD \u0BA4\u0B95\u0BCD\u0B95\u0BBE\u0BB3\u0BBF \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "tomato-pickle.jpg", weight: "500g", price: "\u20B995", avail: true },
      { id: 14, name: "Mixed Pickle", nameTa: "\u0B95\u0BB2\u0BAA\u0BCD\u0BAA\u0BC1 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Mixed vegetable pickle with rich flavors", descTa: "\u0B9A\u0BC1\u0BB5\u0BC8 \u0BA8\u0BBF\u0BB1\u0BC8\u0BA8\u0BCD\u0BA4 \u0B95\u0BB2\u0BAA\u0BCD\u0BAA\u0BC1 \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "mixed-pickle.jpg", weight: "500g", price: "\u20B999", avail: true },
      { id: 15, name: "Amla Pickle", nameTa: "\u0BA8\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF\u0B95\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Healthy amla pickle rich in vitamin C", descTa: "\u0BB5\u0BBF\u0B9F\u0BAE\u0BBF\u0BA9\u0BCD \u0B9A\u0BBF \u0BA8\u0BBF\u0BB1\u0BC8\u0BA8\u0BCD\u0BA4 \u0BA8\u0BC6\u0BB2\u0BCD\u0BB2\u0BBF\u0B95\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "amla-pickle.jpg", weight: "500g", price: "\u20B9119", avail: true },
      { id: 16, name: "Gongura Pickle", nameTa: "\u0B95\u0BCA\u0B99\u0BCD\u0B95\u0BC1\u0BB0\u0BBE \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", desc: "Andhra style gongura pickle with authentic taste", descTa: "\u0B86\u0BA8\u0BCD\u0BA4\u0BCD\u0BB0 \u0BB8\u0BCD\u0B9F\u0BC8\u0BB2\u0BCD \u0B95\u0BCA\u0B99\u0BCD\u0B95\u0BC1\u0BB0\u0BBE \u0B8A\u0BB1\u0BC1\u0B95\u0BBE\u0BAF\u0BCD", image: "gongura-pickle.jpg", weight: "500g", price: "\u20B9109", avail: true }
    ]
  },
  millets: {
    id: "millets",
    name: "Millets",
    nameTa: "\u0B9A\u0BBF\u0BB1\u0BC1\u0BA4\u0BBE\u0BA9\u0BBF\u0BAF\u0B99\u0BCD\u0B95\u0BB3\u0BCD",
    banner: "Nutritious millets for a healthy lifestyle",
    bannerTa: "\u0B86\u0BB0\u0BCB\u0B95\u0BCD\u0B95\u0BBF\u0BAF \u0BB5\u0BBE\u0BB4\u0BCD\u0B95\u0BCD\u0B95\u0BC8\u0B95\u0BCD\u0B95\u0BC1 \u0B9A\u0BBF\u0BB1\u0BC1\u0BA4\u0BBE\u0BA9\u0BBF\u0BAF\u0B99\u0BCD\u0B95\u0BB3\u0BCD",
    products: [
      { id: 17, name: "Ragi", nameTa: "\u0B95\u0BC7\u0BB4\u0BCD\u0BB5\u0BB0\u0B95\u0BC1", desc: "Nutritious finger millet rich in calcium", descTa: "\u0B95\u0BB2\u0BCD\u0B9A\u0BBF\u0BAF\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0B9A\u0BBF\u0BB1\u0BC1\u0BA4\u0BBE\u0BA9\u0BBF\u0BAF\u0BAE\u0BCD", image: "ragi.jpg", weight: "1kg", price: "\u20B990", avail: true },
      { id: 18, name: "Thinai", nameTa: "\u0BA4\u0BBF\u0BA9\u0BC8", desc: "Foxtail millet rich in fiber and protein", descTa: "\u0BA8\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1 \u0BA8\u0BBF\u0BB1\u0BC8\u0BA8\u0BCD\u0BA4 \u0BA4\u0BBF\u0BA9\u0BC8", image: "thinai.jpg", weight: "1kg", price: "\u20B9120", avail: true },
      { id: 19, name: "Kambu", nameTa: "\u0B95\u0BAE\u0BCD\u0BAA\u0BC1", desc: "Pearl millet great for summer cooling", descTa: "\u0B95\u0BCB\u0B9F\u0BC8\u0B95\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0B95\u0BAE\u0BCD\u0BAA\u0BC1", image: "kambu.jpg", weight: "1kg", price: "\u20B980", avail: true },
      { id: 20, name: "Varagu", nameTa: "\u0BB5\u0BB0\u0B95\u0BC1", desc: "Kodo millet ideal for diabetes management", descTa: "\u0BA8\u0BC0\u0BB0\u0BBF\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BC8\u0B95\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0BB5\u0BB0\u0B95\u0BC1", image: "varagu.jpg", weight: "1kg", price: "\u20B9110", avail: true },
      { id: 21, name: "Samai", nameTa: "\u0B9A\u0BBE\u0BAE\u0BC8", desc: "Little millet perfect for wholesome meals", descTa: "\u0B86\u0BB0\u0BCB\u0B95\u0BCD\u0B95\u0BBF\u0BAF\u0BAE\u0BBE\u0BA9 \u0B9A\u0BBE\u0BAE\u0BC8 \u0B85\u0BB0\u0BBF\u0B9A\u0BBF", image: "samai.jpg", weight: "1kg", price: "\u20B9130", avail: true },
      { id: 22, name: "Kuthiraivali", nameTa: "\u0B95\u0BC1\u0BA4\u0BBF\u0BB0\u0BC8\u0BB5\u0BBE\u0BB2\u0BBF", desc: "Barnyard millet light and easy to digest", descTa: "\u0B87\u0BB2\u0BC8\u0B95\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0B95\u0BC1\u0BA4\u0BBF\u0BB0\u0BC8\u0BB5\u0BBE\u0BB2\u0BBF", image: "kuthiraivali.jpg", weight: "1kg", price: "\u20B9120", avail: true },
      { id: 23, name: "Barnyard Millet", nameTa: "\u0B95\u0BC1\u0BA4\u0BBF\u0BB0\u0BC8\u0BB5\u0BBE\u0BB2\u0BBF \u0B85\u0BB0\u0BBF\u0B9A\u0BBF", desc: "Organic barnyard millet for healthy diet", descTa: "\u0B9A\u0BC1\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0B95\u0BC1\u0BA4\u0BBF\u0BB0\u0BC8\u0BB5\u0BBE\u0BB2\u0BBF", image: "barnyard-millet.jpg", weight: "1kg", price: "\u20B9110", avail: true }
    ]
  },
  podi: {
    id: "podi",
    name: "Podi Varieties",
    nameTa: "\u0BAA\u0BCA\u0B9F\u0BBF \u0BB5\u0B95\u0BC8\u0B95\u0BB3\u0BCD",
    banner: "Flavorful podi varieties to enhance your meals",
    bannerTa: "\u0B89\u0BA3\u0BB5\u0BC8 \u0BA8\u0BBF\u0BB0\u0BCD\u0BAA\u0BCD\u0BAA\u0BC1\u0B9A\u0BCD \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF\u0BC1\u0BAE\u0BCD \u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BBE\u0BA9 \u0BAA\u0BCA\u0B9F\u0BBF \u0BB5\u0B95\u0BC8\u0B95\u0BB3\u0BCD",
    products: [
      { id: 24, name: "Idli Podi", nameTa: "\u0B87\u0B9F\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Traditional idli podi with roasted gram dal and spices", descTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BAE\u0BC1\u0BB1\u0BC8\u0BAF\u0BBF\u0BB2\u0BCD \u0BA4\u0BAF\u0BBE\u0BB0\u0BBF\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F \u0B87\u0B9F\u0BCD\u0BB2\u0BBF \u0BAA\u0BCA\u0B9F\u0BBF", image: "idli-podi.jpg", weight: "250g", price: "\u20B945", avail: true },
      { id: 25, name: "Paruppu Podi", nameTa: "\u0BAA\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Protein rich paruppu podi with spices", descTa: "\u0BAA\u0BC2\u0BB0\u0BCB\u0B9A\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BCD\u0B95\u0BC1 \u0BA8\u0BB2\u0BCD\u0BB2 \u0BAA\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", image: "paruppu-podi.jpg", weight: "250g", price: "\u20B955", avail: true },
      { id: 26, name: "Garlic Podi", nameTa: "\u0BAA\u0BC2\u0BA3\u0BCD\u0B9F\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Spicy garlic podi with authentic flavors", descTa: "\u0B95\u0BBE\u0BB0\u0BAE\u0BBE\u0BA9 \u0BAA\u0BC2\u0BA3\u0BCD\u0B9F\u0BC1 \u0BAA\u0BCA\u0B9F\u0BBF", image: "garlic-podi.jpg", weight: "250g", price: "\u20B965", avail: true },
      { id: 27, name: "Curry Leaf Podi", nameTa: "\u0B95\u0BB1\u0BBF\u0BB5\u0BC7\u0BAA\u0BCD\u0BAA\u0BBF\u0BB2\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Flavorful curry leaf podi for rice", descTa: "\u0BAE\u0BA3\u0BAE\u0BCD \u0BAE\u0BBF\u0B95\u0BCD\u0B95 \u0B95\u0BB1\u0BBF\u0BB5\u0BC7\u0BAA\u0BCD\u0BAA\u0BBF\u0BB2\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", image: "curry-leaf-podi.jpg", weight: "250g", price: "\u20B970", avail: true },
      { id: 28, name: "Flaxseed Podi", nameTa: "\u0B86\u0BB3\u0BBF \u0BB5\u0BBF\u0BA4\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Healthy flaxseed podi rich in omega 3", descTa: "\u0B92\u0BAE\u0BC6\u0B95\u0BBE 3 \u0BA8\u0BBF\u0BB1\u0BC8\u0BA8\u0BCD\u0BA4 \u0B86\u0BB3\u0BBF \u0BB5\u0BBF\u0BA4\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", image: "flaxseed-podi.jpg", weight: "250g", price: "\u20B985", avail: true },
      { id: 29, name: "Drumstick Leaf Podi", nameTa: "\u0BAE\u0BC1\u0BB0\u0BC1\u0B99\u0BCD\u0B95\u0BC8 \u0B87\u0BB2\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", desc: "Nutritious drumstick leaf podi with iron", descTa: "\u0B87\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1 \u0BA8\u0BBF\u0BB1\u0BC8\u0BA8\u0BCD\u0BA4 \u0BAE\u0BC1\u0BB0\u0BC1\u0B99\u0BCD\u0B95\u0BC8 \u0B87\u0BB2\u0BC8 \u0BAA\u0BCA\u0B9F\u0BBF", image: "drumstick-leaf-podi.jpg", weight: "250g", price: "\u20B975", avail: true }
    ]
  },
  readymix: {
    id: "readymix",
    name: "Ready Mix",
    nameTa: "\u0BB0\u0BC6\u0B9F\u0BBF \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD",
    banner: "Instant ready mixes for quick and tasty meals",
    bannerTa: "\u0BB5\u0BBF\u0BB0\u0BC8\u0BB5\u0BBE\u0BA9 \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BBE\u0BA9 \u0B89\u0BA3\u0BB5\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0B89\u0B9F\u0BA9\u0BCD \u0BAA\u0BAF\u0BA9\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0BAE\u0BCD \u0BB0\u0BC6\u0B9F\u0BBF \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD",
    products: [
      { id: 30, name: "Adai Mix", nameTa: "\u0B85\u0B9F\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", desc: "Instant adai mix with lentils and spices", descTa: "\u0B89\u0B9F\u0BA9\u0BCD \u0B85\u0B9F\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", image: "adai-mix.jpg", weight: "500g", price: "\u20B975", avail: true },
      { id: 31, name: "Ragi Dosa Mix", nameTa: "\u0B95\u0BC7\u0BB4\u0BCD\u0BB5\u0BB0\u0B95\u0BC1 \u0BA4\u0BCB\u0B9A\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", desc: "Instant ragi dosa mix healthy and tasty", descTa: "\u0B89\u0B9F\u0BA9\u0BCD \u0B95\u0BC7\u0BB4\u0BCD\u0BB5\u0BB0\u0B95\u0BC1 \u0BA4\u0BCB\u0B9A\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", image: "ragi-dosa-mix.jpg", weight: "500g", price: "\u20B985", avail: true },
      { id: 32, name: "Murukku Mix", nameTa: "\u0BAE\u0BC1\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", desc: "Ready murukku mix for crispy snacks", descTa: "\u0BAE\u0BC1\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD \u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0B9A\u0BC1\u0BB5\u0BC8", image: "murukku-mix.jpg", weight: "500g", price: "\u20B980", avail: true },
      { id: 33, name: "Idiyappam Mix", nameTa: "\u0B87\u0B9F\u0BBF\u0BAF\u0BBE\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", desc: "Instant idiyappam mix soft and fluffy", descTa: "\u0B89\u0B9F\u0BA9\u0BCD \u0B87\u0B9F\u0BBF\u0BAF\u0BBE\u0BAA\u0BCD\u0BAA\u0BAE\u0BCD \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", image: "idiyappam-mix.jpg", weight: "500g", price: "\u20B990", avail: true },
      { id: 34, name: "Kozhukattai Mix", nameTa: "\u0B95\u0BCA\u0BB4\u0BC1\u0B95\u0BCD\u0B95\u0B9F\u0BCD\u0B9F\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", desc: "Ready mix for soft kozhukattai", descTa: "\u0BAE\u0BC6\u0BA4\u0BC1\u0BB5\u0BBE\u0BA9 \u0B95\u0BCA\u0BB4\u0BC1\u0B95\u0BCD\u0B95\u0B9F\u0BCD\u0B9F\u0BC8 \u0BAE\u0BBF\u0B95\u0BCD\u0BB8\u0BCD", image: "kozhukattai-mix.jpg", weight: "500g", price: "\u20B995", avail: true }
    ]
  },
  snacks: {
    id: "snacks",
    name: "Snacks",
    nameTa: "\u0BA8\u0BCB\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1\u0BA4\u0BCD \u0BA4\u0BC0\u0BA9\u0BBF\u0B95\u0BB3\u0BCD",
    banner: "Crispy and delicious traditional snacks",
    bannerTa: "\u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0B9A\u0BC1\u0BB5\u0BC8\u0BAF\u0BBE\u0BA9 \u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BA8\u0BCB\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1\u0BA4\u0BCD \u0BA4\u0BC0\u0BA9\u0BBF\u0B95\u0BB3\u0BCD",
    products: [
      { id: 35, name: "Murukku", nameTa: "\u0BAE\u0BC1\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1", desc: "Crispy spiral murukku made with rice flour", descTa: "\u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0BAE\u0BC1\u0BB1\u0BC1\u0B95\u0BCD\u0B95\u0BC1", image: "murukku.jpg", weight: "250g", price: "\u20B960", avail: true },
      { id: 36, name: "Seedai", nameTa: "\u0B9A\u0BC0\u0B9F\u0BC8", desc: "Crunchy seedai snack perfect for festivals", descTa: "\u0BA4\u0BBF\u0BB0\u0BC1\u0BB5\u0BBF\u0BB4\u0BBE \u0B9A\u0BC0\u0B9F\u0BC8", image: "seedai.jpg", weight: "250g", price: "\u20B965", avail: true },
      { id: 37, name: "Ribbon Pakoda", nameTa: "\u0BB0\u0BBF\u0BAA\u0BCD\u0BAA\u0BA9\u0BCD \u0BAA\u0B95\u0BCB\u0B9F\u0BBE", desc: "Crispy ribbon pakoda savory snack", descTa: "\u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0BB0\u0BBF\u0BAA\u0BCD\u0BAA\u0BA9\u0BCD \u0BAA\u0B95\u0BCB\u0B9F\u0BBE", image: "ribbon-pakoda.jpg", weight: "250g", price: "\u20B970", avail: true },
      { id: 38, name: "Karasev", nameTa: "\u0B95\u0BBE\u0BB0\u0B9A\u0BC7\u0BB5\u0BCD", desc: "Crunchy karasev with spicy flavors", descTa: "\u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0B95\u0BBE\u0BB0\u0B9A\u0BC7\u0BB5\u0BCD", image: "karasev.jpg", weight: "250g", price: "\u20B975", avail: true },
      { id: 39, name: "Mixture", nameTa: "\u0BAE\u0BBF\u0B95\u0BCD\u0B9A\u0BB0\u0BCD", desc: "Spicy mixture with peanuts and lentils", descTa: "\u0B95\u0BBE\u0BB0\u0BAE\u0BBE\u0BA9 \u0BAE\u0BBF\u0B95\u0BCD\u0B9A\u0BB0\u0BCD", image: "mixture.jpg", weight: "250g", price: "\u20B970", avail: true },
      { id: 40, name: "Banana Chips", nameTa: "\u0BB5\u0BBE\u0BB4\u0BC8\u0B95\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B9A\u0BBF\u0BAA\u0BCD\u0BB8\u0BCD", desc: "Crispy banana chips lightly salted", descTa: "\u0BAE\u0BCA\u0BB0\u0BBF\u0BAF\u0BBE\u0BA9 \u0BB5\u0BBE\u0BB4\u0BC8\u0B95\u0BCD\u0B95\u0BBE\u0BAF\u0BCD \u0B9A\u0BBF\u0BAA\u0BCD\u0BB8\u0BCD", image: "banana-chips.jpg", weight: "250g", price: "\u20B980", avail: true },
      { id: 41, name: "Thattai", nameTa: "\u0BA4\u0B9F\u0BCD\u0B9F\u0BC8", desc: "Traditional thattai crispy and delicious", descTa: "\u0BAA\u0BBE\u0BB0\u0BAE\u0BCD\u0BAA\u0BB0\u0BBF\u0BAF \u0BA4\u0B9F\u0BCD\u0B9F\u0BC8", image: "thattai.jpg", weight: "250g", price: "\u20B960", avail: true }
    ]
  }
};

var allProducts = [];
Object.keys(products).forEach(function(key) {
  var cat = products[key];
  cat.products.forEach(function(prod) {
    allProducts.push({
      id: prod.id,
      name: prod.name,
      nameTa: prod.nameTa,
      category: cat.name,
      categoryTa: cat.nameTa,
      desc: prod.desc,
      descTa: prod.descTa,
      image: prod.image,
      weight: prod.weight,
      price: prod.price,
      avail: prod.avail,
      url: "category.html?type=" + key
    });
  });
});
