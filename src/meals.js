// All campus meals for Dishi
const meals = [
  // BREAKFAST
  { id: 1, name: "Mandazi + Chai", time: "Breakfast", cost: 40, protein: "Low", filling: "Medium", where: "Mama mboga / Canteen", emoji: "🥐" },
  { id: 2, name: "Uji + Bread", time: "Breakfast", cost: 30, protein: "Low", filling: "Low", where: "Canteen / Hostel kitchen", emoji: "🥣" },
  { id: 3, name: "Boiled Eggs + Chai", time: "Breakfast", cost: 50, protein: "High", filling: "Medium", where: "Any mama mboga", emoji: "🥚" },
  { id: 4, name: "Mkate + Margarine + Chai", time: "Breakfast", cost: 25, protein: "Low", filling: "Low", where: "Canteen", emoji: "🍞" },
  { id: 5, name: "Viazi Karai", time: "Breakfast", cost: 30, protein: "Low", filling: "Medium", where: "Campus gate vendors", emoji: "🥔" },
  { id: 6, name: "Wimbi Porridge", time: "Breakfast", cost: 20, protein: "Medium", filling: "Medium", where: "Canteen / Home kitchen", emoji: "🥛" },
  { id: 7, name: "Chapati + Chai", time: "Breakfast", cost: 45, protein: "Low", filling: "Medium", where: "Canteen", emoji: "🫓" },
  { id: 8, name: "Groundnut Butter Sandwich", time: "Breakfast", cost: 35, protein: "Medium", filling: "Medium", where: "Supermarket / Home", emoji: "🥜" },

  // LUNCH
  { id: 9, name: "Ugali + Sukuma Wiki", time: "Lunch", cost: 70, protein: "Low", filling: "High", where: "Mama mboga / Canteen", emoji: "🌽" },
  { id: 10, name: "Githeri ya Plain", time: "Lunch", cost: 60, protein: "High", filling: "High", where: "Canteen / Home kitchen", emoji: "🫘" },
  { id: 11, name: "Rice + Beans", time: "Lunch", cost: 80, protein: "High", filling: "High", where: "Canteen", emoji: "🍚" },
  { id: 12, name: "Pilau ya Kuku", time: "Lunch", cost: 150, protein: "Very High", filling: "Very High", where: "Canteen / Kuku joint", emoji: "🍗" },
  { id: 13, name: "Ndengu + Chapati (2)", time: "Lunch", cost: 90, protein: "High", filling: "High", where: "Mama mboga", emoji: "🍛" },
  { id: 14, name: "Ugali + Omena", time: "Lunch", cost: 75, protein: "High", filling: "High", where: "Mama mboga", emoji: "🐟" },
  { id: 15, name: "Mukimo", time: "Lunch", cost: 80, protein: "Medium", filling: "Very High", where: "Canteen / Home", emoji: "🥗" },
  { id: 16, name: "Spaghetti Bolognese", time: "Lunch", cost: 120, protein: "High", filling: "High", where: "Canteen / Hostel kitchen", emoji: "🍝" },
  { id: 17, name: "Wali + Maharagwe", time: "Lunch", cost: 85, protein: "High", filling: "High", where: "Mama mboga", emoji: "🍲" },
  { id: 18, name: "Ugali + Ndengu", time: "Lunch", cost: 70, protein: "High", filling: "High", where: "Canteen", emoji: "🥘" },
  { id: 19, name: "Chips + Kuku", time: "Lunch", cost: 200, protein: "High", filling: "Very High", where: "Campus kiosk / hotel", emoji: "🍟" },
  { id: 20, name: "Chapati + Beans Stew", time: "Lunch", cost: 80, protein: "High", filling: "High", where: "Canteen", emoji: "🫓" },

  // SUPPER
  { id: 21, name: "Ugali + Beef Stew", time: "Supper", cost: 130, protein: "High", filling: "Very High", where: "Canteen / Mama mboga", emoji: "🥩" },
  { id: 22, name: "Githeri + Avocado", time: "Supper", cost: 90, protein: "High", filling: "Very High", where: "Home kitchen / Canteen", emoji: "🥑" },
  { id: 23, name: "Rice + Chicken Curry", time: "Supper", cost: 160, protein: "Very High", filling: "Very High", where: "Canteen", emoji: "🍛" },
  { id: 24, name: "Ugali + Cabbage", time: "Supper", cost: 65, protein: "Low", filling: "High", where: "Mama mboga", emoji: "🥬" },
  { id: 25, name: "Mukimo + Mbuzi", time: "Supper", cost: 200, protein: "Very High", filling: "Very High", where: "Special joints near campus", emoji: "🐐" },
  { id: 26, name: "Chapati + Meat Stew (3)", time: "Supper", cost: 150, protein: "High", filling: "Very High", where: "Mama mboga / Canteen", emoji: "🍖" },
  { id: 27, name: "Wali + Samaki Fry", time: "Supper", cost: 140, protein: "Very High", filling: "Very High", where: "Canteen", emoji: "🐠" },
  { id: 28, name: "Spaghetti + Egg Sauce", time: "Supper", cost: 100, protein: "High", filling: "High", where: "Hostel kitchen", emoji: "🍳" },

  // SNACKS
  { id: 29, name: "Smokie Pasua + Kachumbari", time: "Snack", cost: 40, protein: "Medium", filling: "Low", where: "Campus gate / walkways", emoji: "🌭" },
  { id: 30, name: "Mutura (Blood Sausage)", time: "Snack", cost: 50, protein: "High", filling: "Medium", where: "Roadside vendor", emoji: "🥙" },
  { id: 31, name: "Mkwaju (Tamarind)", time: "Snack", cost: 10, protein: "Low", filling: "Low", where: "Campus hawkers", emoji: "🍬" },
  { id: 32, name: "Samosa (3 pcs)", time: "Snack", cost: 45, protein: "Medium", filling: "Low", where: "Canteen / kiosk", emoji: "🥟" },
  { id: 33, name: "Groundnuts (kibaba)", time: "Snack", cost: 20, protein: "High", filling: "Low", where: "Campus hawkers", emoji: "🥜" },
  { id: 34, name: "Sugarcane", time: "Snack", cost: 20, protein: "Low", filling: "Low", where: "Gate vendors", emoji: "🌿" },
  { id: 35, name: "Boiled Maize (mahindi)", time: "Snack", cost: 20, protein: "Low", filling: "Medium", where: "Campus walkways", emoji: "🌽" },
  { id: 36, name: "Roasted Maize (Choma)", time: "Snack", cost: 30, protein: "Low", filling: "Medium", where: "Evening campus vendors", emoji: "🔥" },
  { id: 37, name: "Banana + Groundnuts", time: "Snack", cost: 30, protein: "Medium", filling: "Medium", where: "Canteen / supermarket", emoji: "🍌" },
  { id: 38, name: "Bhajia (Potato Fritters)", time: "Snack", cost: 40, protein: "Low", filling: "Medium", where: "Campus kiosks", emoji: "🥔" },
];

export default meals;
