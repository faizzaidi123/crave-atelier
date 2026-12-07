import { getDbStatus } from '../config/db.js';
import { Food } from '../models/Food.js';
import { Category } from '../models/Category.js';
import { Restaurant } from '../models/Restaurant.js';
import { memoryStore } from '../utils/seedData.js';
import { uploadImageToCloudinary } from '../config/cloudinary.js';
import { validateFoodInput } from '../validators/inputValidator.js';

export const getFoods = async (req, res, next) => {
  try {
    const { category, search, veg, bestseller, chef, flash, sort, maxPrice, restaurantId } = req.query;
    let items = getDbStatus() ? await Food.find() : [...memoryStore.foods];

    if (category && category.toLowerCase() !== 'all') {
      items = items.filter((f) => f.category.toLowerCase() === category.toLowerCase());
    }
    if (restaurantId) {
      items = items.filter((f) => String(f.restaurantId) === String(restaurantId));
    }
    if (veg === 'true') {
      items = items.filter((f) => f.isVeg === true);
    }
    if (bestseller === 'true') {
      items = items.filter((f) => f.isBestSeller === true);
    }
    if (chef === 'true') {
      items = items.filter((f) => f.isChefRecommendation === true);
    }
    if (flash === 'true') {
      items = items.filter((f) => f.isFlashDeal === true);
    }
    if (maxPrice) {
      items = items.filter((f) => Number(f.price) <= Number(maxPrice));
    }
    if (search) {
      const q = search.toLowerCase().trim();
      items = items.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.restaurantName.toLowerCase().includes(q) ||
          (f.ingredients && f.ingredients.some((i) => i.toLowerCase().includes(q)))
      );
    }

    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    if (sort === 'rating') items.sort((a, b) => b.rating - a.rating);

    res.json({ success: true, count: items.length, foods: items });
  } catch (err) {
    next(err);
  }
};

export const getFoodById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let food = null;
    if (getDbStatus()) {
      food = await Food.findOne({ $or: [{ _id: id }, { slug: id }] }).catch(() => null);
    }
    if (!food) {
      food = memoryStore.foods.find((f) => String(f._id) === String(id) || f.slug === id);
    }
    if (!food) return res.status(404).json({ success: false, message: 'Dish not found' });
    res.json({ success: true, food });
  } catch (err) {
    next(err);
  }
};

export const createFood = async (req, res, next) => {
  try {
    const validation = validateFoodInput(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ success: false, message: validation.errors.join(' ') });
    }
    const uploaded = await uploadImageToCloudinary(req.body.image, 'crave-atelier/foods');
    const slug = req.body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);

    const payload = {
      _id: `food_${Date.now()}`,
      name: req.body.name,
      slug,
      description: req.body.description || 'Chef-curated signature culinary creation.',
      image: uploaded?.url || req.body.image,
      price: Number(req.body.price),
      originalPrice: Number(req.body.originalPrice || Math.round(req.body.price * 1.2)),
      discount: Number(req.body.discount || 15),
      rating: Number(req.body.rating || 4.9),
      reviewCount: 42,
      category: req.body.category,
      restaurantId: req.body.restaurantId || 'rest_1',
      restaurantName: req.body.restaurantName || 'The Spice Room Atelier',
      isVeg: req.body.isVeg !== undefined ? Boolean(req.body.isVeg) : true,
      isBestSeller: Boolean(req.body.isBestSeller),
      isChefRecommendation: Boolean(req.body.isChefRecommendation),
      chefNote: req.body.chefNote || 'Prepared fresh to order using heirloom ingredients.',
      chefName: req.body.chefName || 'Chef Ranveer Oberoi',
      chefAvatar:
        req.body.chefAvatar ||
        'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&q=80',
      isFlashDeal: Boolean(req.body.isFlashDeal),
      isAvailable: req.body.isAvailable !== undefined ? Boolean(req.body.isAvailable) : true,
      prepTime: req.body.prepTime || '20–25 min',
      ingredients: Array.isArray(req.body.ingredients)
        ? req.body.ingredients
        : (req.body.ingredients || 'Artisanal Spices, Fresh Herbs, Chef Reduction').split(',').map((s) => s.trim()),
      nutrition: req.body.nutrition || { calories: 560, protein: '28g', carbs: '48g', fat: '24g' },
      sizes: req.body.sizes || [
        { name: 'Regular', priceDelta: 0 },
        { name: 'Large', priceDelta: 160 },
        { name: 'Extra Large', priceDelta: 280 },
      ],
      addons: req.body.addons || [
        { name: 'Artisanal Cheese Dip', price: 69 },
        { name: 'Truffle Herb Drizzle', price: 89 },
      ],
    };

    if (getDbStatus()) {
      const { _id, ...dbPayload } = payload;
      const saved = await Food.create(dbPayload);
      return res.status(201).json({ success: true, food: saved });
    }
    memoryStore.foods.unshift(payload);
    res.status(201).json({ success: true, food: payload });
  } catch (err) {
    next(err);
  }
};

export const updateFood = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      const updated = await Food.findByIdAndUpdate(id, req.body, { new: true });
      if (updated) return res.json({ success: true, food: updated });
    }
    const idx = memoryStore.foods.findIndex((f) => String(f._id) === String(id));
    if (idx === -1) return res.status(404).json({ success: false, message: 'Dish not found' });
    memoryStore.foods[idx] = { ...memoryStore.foods[idx], ...req.body };
    res.json({ success: true, food: memoryStore.foods[idx] });
  } catch (err) {
    next(err);
  }
};

export const deleteFood = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getDbStatus()) {
      await Food.findByIdAndDelete(id).catch(() => null);
    }
    memoryStore.foods = memoryStore.foods.filter((f) => String(f._id) !== String(id));
    res.json({ success: true, message: 'Dish deleted successfully' });
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = getDbStatus() ? await Category.find() : memoryStore.categories;
    res.json({ success: true, categories });
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const { name, image, icon, accentColor } = req.body;
    const newCat = {
      _id: `cat_${Date.now()}`,
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      image:
        image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=85',
      icon: icon || 'Sparkles',
      accentColor: accentColor || '#FF5722',
      itemCount: 12,
      featured: true,
    };
    if (getDbStatus()) {
      const { _id, ...dbCat } = newCat;
      const saved = await Category.create(dbCat);
      return res.status(201).json({ success: true, category: saved });
    }
    memoryStore.categories.push(newCat);
    res.status(201).json({ success: true, category: newCat });
  } catch (err) {
    next(err);
  }
};

export const getRestaurants = async (req, res, next) => {
  try {
    const { search, featured } = req.query;
    let list = getDbStatus() ? await Restaurant.find() : [...memoryStore.restaurants];
    if (featured === 'true') list = list.filter((r) => r.isFeatured);
    if (search) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
          r.address.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, restaurants: list });
  } catch (err) {
    next(err);
  }
};

export const createRestaurant = async (req, res, next) => {
  try {
    const payload = {
      _id: `rest_${Date.now()}`,
      name: req.body.name,
      slug: req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      image:
        req.body.image ||
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85',
      rating: Number(req.body.rating || 4.8),
      reviewCount: 180,
      deliveryTime: req.body.deliveryTime || '25–30 min',
      cuisine: Array.isArray(req.body.cuisine)
        ? req.body.cuisine
        : (req.body.cuisine || 'Contemporary Fine Dining').split(',').map((c) => c.trim()),
      distance: req.body.distance || '2.4 km',
      deliveryFee: Number(req.body.deliveryFee || 0),
      offer: req.body.offer || '20% OFF',
      isFeatured: true,
      isTrending: true,
      address: req.body.address || 'Connaught Place, New Delhi',
      priceRange: req.body.priceRange || '₹₹₹',
      chefName: req.body.chefName || 'Executive Chef',
    };
    if (getDbStatus()) {
      const { _id, ...dbRest } = payload;
      const saved = await Restaurant.create(dbRest);
      return res.status(201).json({ success: true, restaurant: saved });
    }
    memoryStore.restaurants.unshift(payload);
    res.status(201).json({ success: true, restaurant: payload });
  } catch (err) {
    next(err);
  }
};

export const globalSearch = async (req, res, next) => {
  try {
    const q = (req.query.q || '').toLowerCase().trim();
    const foods = getDbStatus() ? await Food.find() : memoryStore.foods;
    const restaurants = getDbStatus() ? await Restaurant.find() : memoryStore.restaurants;
    const categories = getDbStatus() ? await Category.find() : memoryStore.categories;

    if (!q) {
      return res.json({
        success: true,
        foods: foods.slice(0, 5),
        restaurants: restaurants.slice(0, 3),
        categories: categories.slice(0, 5),
      });
    }

    const matchedFoods = foods.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.restaurantName.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
    const matchedRestaurants = restaurants.filter(
      (r) => r.name.toLowerCase().includes(q) || r.cuisine.some((c) => c.toLowerCase().includes(q))
    );
    const matchedCategories = categories.filter((c) => c.name.toLowerCase().includes(q));

    res.json({
      success: true,
      foods: matchedFoods.slice(0, 8),
      restaurants: matchedRestaurants.slice(0, 4),
      categories: matchedCategories,
    });
  } catch (err) {
    next(err);
  }
};
