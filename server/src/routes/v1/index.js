const express = require('express');
const router = express.Router();

// Моковые данные для API
const ads = [
  {
    id: '1',
    title: 'iPhone 13 Pro',
    description: 'Отличное состояние, батарея 100%. Продаю в связи с переходом на новую модель.',
    price: 75000,
    category: 'Электроника',
    images: [
      'https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=iPhone+Front',
      'https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=iPhone+Back',
      'https://via.placeholder.com/400x300/9013FE/FFFFFF?text=iPhone+Side'
    ],
    status: 'pending',
    priority: 'urgent',
    createdAt: '2024-01-15T10:30:00Z',
    seller: {
      id: 'seller1',
      name: 'Иван Петров',
      rating: 4.8,
      adCount: 15,
      registrationDate: '2023-01-10'
    },
    characteristics: {
      'Состояние': 'Отличное',
      'Память': '256 ГБ',
      'Цвет': 'Графитовый',
      'Гарантия': 'До 2025 года'
    },
    moderationHistory: []
  },
  {
    id: '2',
    title: 'Ноутбук Dell XPS 15',
    description: 'Мощный ноутбук для работы и игр. Идеальное состояние, все оригинальное.',
    price: 120000,
    category: 'Электроника',
    images: [
      'https://via.placeholder.com/400x300/4A90E2/FFFFFF?text=Dell+XPS+Open',
      'https://via.placeholder.com/400x300/50E3C2/FFFFFF?text=Dell+XPS+Keyboard',
      'https://via.placeholder.com/400x300/9013FE/FFFFFF?text=Dell+XPS+Screen'
    ],
    status: 'approved',
    priority: 'normal',
    createdAt: '2024-01-14T15:20:00Z',
    seller: {
      id: 'seller2',
      name: 'Мария Сидорова',
      rating: 4.9,
      adCount: 8,
      registrationDate: '2023-03-15'
    },
    characteristics: {
      'Процессор': 'Intel i7-12700H',
      'Оперативная память': '16 ГБ',
      'SSD': '512 ГБ',
      'Экран': '15.6" 4K'
    },
    moderationHistory: [
      {
        id: 'mod1',
        moderatorName: 'Петр Иванов',
        action: 'approved',
        timestamp: '2024-01-14T16:00:00Z',
        comment: 'Все соответствует правилам'
      }
    ]
  }
];

// GET /api/v1/ads - Получить список объявлений
router.get('/ads', (req, res) => {
  const { page = 1, limit = 10, status, category, search, minPrice, maxPrice } = req.query;
  
  let filteredAds = [...ads];
  
  // Фильтрация по статусу
  if (status) {
    const statuses = status.split(',');
    filteredAds = filteredAds.filter(ad => statuses.includes(ad.status));
  }
  
  // Фильтрация по категории
  if (category) {
    filteredAds = filteredAds.filter(ad => ad.category === category);
  }
  
  // Фильтрация по цене
  if (minPrice) {
    filteredAds = filteredAds.filter(ad => ad.price >= parseInt(minPrice));
  }
  if (maxPrice) {
    filteredAds = filteredAds.filter(ad => ad.price <= parseInt(maxPrice));
  }
  
  // Поиск по названию
  if (search) {
    filteredAds = filteredAds.filter(ad => 
      ad.title.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  // Пагинация
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedAds = filteredAds.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: {
      ads: paginatedAds,
      total: filteredAds.length,
      page: parseInt(page),
      totalPages: Math.ceil(filteredAds.length / limit)
    }
  });
});

// GET /api/v1/ads/:id - Получить объявление по ID
router.get('/ads/:id', (req, res) => {
  const ad = ads.find(a => a.id === req.params.id);
  if (!ad) {
    return res.status(404).json({
      success: false,
      error: 'Объявление не найдено'
    });
  }
  
  res.json({
    success: true,
    data: ad
  });
});

// PATCH /api/v1/ads/:id - Обновить статус объявления
router.patch('/ads/:id', (req, res) => {
  const { status, comment } = req.body;
  const ad = ads.find(a => a.id === req.params.id);
  
  if (!ad) {
    return res.status(404).json({
      success: false,
      error: 'Объявление не найдено'
    });
  }
  
  // Обновляем статус
  ad.status = status;
  
  // Добавляем в историю модерации
  ad.moderationHistory.push({
    id: `mod${ad.moderationHistory.length + 1}`,
    moderatorName: 'Текущий модератор',
    action: status,
    timestamp: new Date().toISOString(),
    comment: comment || ''
  });
  
  res.json({
    success: true,
    data: ad
  });
});

// GET /api/v1/stats - Получить статистику
router.get('/stats', (req, res) => {
  const stats = {
    total: ads.length,
    approved: ads.filter(ad => ad.status === 'approved').length,
    rejected: ads.filter(ad => ad.status === 'rejected').length,
    pending: ads.filter(ad => ad.status === 'pending').length,
    averageTime: 2.3,
    activity: [
      { date: '2024-01-15', count: 12 },
      { date: '2024-01-14', count: 8 },
      { date: '2024-01-13', count: 15 },
      { date: '2024-01-12', count: 10 },
      { date: '2024-01-11', count: 7 },
      { date: '2024-01-10', count: 11 },
      { date: '2024-01-09', count: 9 }
    ],
    decisions: [
      { status: 'approved', count: 45 },
      { status: 'rejected', count: 15 },
      { status: 'pending', count: 12 }
    ],
    byCategory: [
      { category: 'Электроника', count: 35 },
      { category: 'Мебель', count: 18 },
      { category: 'Одежда', count: 12 },
      { category: 'Авто', count: 8 }
    ]
  };
  
  res.json({
    success: true,
    data: stats
  });
});

// GET /api/v1/categories - Получить категории
router.get('/categories', (req, res) => {
    const categories = ['Электроника', 'Мебель', 'Одежда', 'Авто', 'Недвижимость', 'Услуги'];
    res.json({
        success: true,
        data: categories
    });
});

module.exports = router;