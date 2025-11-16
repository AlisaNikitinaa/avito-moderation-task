const express = require('express');

const app = express();
const PORT = 3001;

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use(express.json());

// Расширенные тестовые данные с рабочими изображениями
const ads = [
  {
    id: '1',
    title: 'iPhone 13 Pro 256GB',
    description: 'Отличное состояние, батарея 100%. Продажа в связи с переходом на новую модель. Все функции работают идеально.',
    price: 75000,
    category: 'Смартфоны',
    images: [
      'https://via.placeholder.com/400x300/3498db/ffffff?text=iPhone+Front',
      'https://via.placeholder.com/400x300/2ecc71/ffffff?text=iPhone+Back',
      'https://via.placeholder.com/400x300/e74c3c/ffffff?text=iPhone+Side'
    ],
    status: 'pending',
    priority: 'urgent',
    createdAt: '2024-01-14T15:30:00Z',
    characteristics: {
      'Память': '256 ГБ',
      'Цвет': 'Синий',
      'Состояние': 'Отличное',
      'Гарантия': 'До 2025 года'
    },
    seller: {
      id: 'seller1',
      name: 'Иван Петров',
      rating: 4.8,
      adCount: 15,
      registrationDate: '2023-01-10'
    },
    moderationHistory: [
      {
        id: 'mod1',
        moderatorName: 'Алексей Смирнов',
        action: 'pending',
        timestamp: '2024-01-14T15:30:00Z',
        comment: 'Поступило на модерацию'
      }
    ]
  },
  {
    id: '2',
    title: 'Ноутбук Dell XPS 15 2023',
    description: 'Мощный ноутбук для работы и игр. Идеальное состояние, все оригинальное. Подходит для дизайнеров и разработчиков.',
    price: 120000,
    category: 'Ноутбуки',
    images: [
      'https://via.placeholder.com/400x300/9b59b6/ffffff?text=Dell+XPS+Front',
      'https://via.placeholder.com/400x300/f39c12/ffffff?text=Dell+Keyboard',
      'https://via.placeholder.com/400x300/34495e/ffffff?text=Dell+Screen'
    ],
    status: 'approved',
    priority: 'normal',
    createdAt: '2024-01-13T10:20:00Z',
    characteristics: {
      'Процессор': 'Intel i7-13700H',
      'Оперативная память': '16 ГБ',
      'SSD': '512 ГБ',
      'Экран': '15.6" 4K'
    },
    seller: {
      id: 'seller2',
      name: 'Анна Сидорова',
      rating: 4.9,
      adCount: 8,
      registrationDate: '2023-03-15'
    },
    moderationHistory: [
      {
        id: 'mod2',
        moderatorName: 'Мария Иванова',
        action: 'approved',
        timestamp: '2024-01-13T11:00:00Z',
        comment: 'Все соответствует правилам'
      }
    ]
  },
  {
    id: '3',
    title: 'Диван угловой новый',
    description: 'Удобный угловой диван, почти новый. Цвет: серый. Подходит для гостиной.',
    price: 25000,
    category: 'Мебель',
    images: [
      'https://via.placeholder.com/400x300/e67e22/ffffff?text=Sofa+Front',
      'https://via.placeholder.com/400x300/95a5a6/ffffff?text=Sofa+Side',
      'https://via.placeholder.com/400x300/d35400/ffffff?text=Sofa+Back'
    ],
    status: 'rejected',
    priority: 'low',
    createdAt: '2024-01-12T08:15:00Z',
    characteristics: {
      'Цвет': 'Серый',
      'Материал': 'Ткань',
      'Размер': 'Угловой 2.5м',
      'Состояние': 'Новый'
    },
    seller: {
      id: 'seller3',
      name: 'Петр Иванов',
      rating: 4.5,
      adCount: 3,
      registrationDate: '2023-11-20'
    },
    moderationHistory: [
      {
        id: 'mod3',
        moderatorName: 'Сергей Козлов',
        action: 'rejected',
        timestamp: '2024-01-12T09:30:00Z',
        comment: 'Неверная категория'
      }
    ]
  },
  {
    id: '4',
    title: 'Samsung Galaxy S23 Ultra',
    description: 'Флагманский смартфон, отличное состояние. Камера 200МП, стилус в комплекте.',
    price: 85000,
    category: 'Смартфоны',
    images: [
      'https://via.placeholder.com/400x300/1abc9c/ffffff?text=Samsung+Front',
      'https://via.placeholder.com/400x300/27ae60/ffffff?text=Samsung+Back',
      'https://via.placeholder.com/400x300/2980b9/ffffff?text=Samsung+Side'
    ],
    status: 'pending',
    priority: 'urgent',
    createdAt: '2024-01-14T14:20:00Z',
    characteristics: {
      'Память': '512 ГБ',
      'Цвет': 'Черный',
      'Камера': '200 МП',
      'Стилус': 'В комплекте'
    },
    seller: {
      id: 'seller4',
      name: 'Ольга Новикова',
      rating: 4.7,
      adCount: 12,
      registrationDate: '2023-02-14'
    },
    moderationHistory: [
      {
        id: 'mod4',
        moderatorName: 'Алексей Смирнов',
        action: 'pending',
        timestamp: '2024-01-14T14:20:00Z',
        comment: 'Поступило на модерацию'
      }
    ]
  },
  {
    id: '5',
    title: 'Фотокамера Canon EOS R5',
    description: 'Профессиональная беззеркальная камера. Отличное состояние, мало использования.',
    price: 180000,
    category: 'Фототехника',
    images: [
      'https://via.placeholder.com/400x300/8e44ad/ffffff?text=Canon+Front',
      'https://via.placeholder.com/400x300/c0392b/ffffff?text=Canon+Back',
      'https://via.placeholder.com/400x300/16a085/ffffff?text=Canon+Lens'
    ],
    status: 'pending',
    priority: 'normal',
    createdAt: '2024-01-14T16:45:00Z',
    characteristics: {
      'Матрица': '45 МП',
      'Стабилизация': '5-осевая',
      'Видео': '8K',
      'Объектив': 'В комплекте'
    },
    seller: {
      id: 'seller5',
      name: 'Дмитрий Волков',
      rating: 4.6,
      adCount: 7,
      registrationDate: '2023-05-20'
    },
    moderationHistory: [
      {
        id: 'mod5',
        moderatorName: 'Алексей Смирнов',
        action: 'pending',
        timestamp: '2024-01-14T16:45:00Z',
        comment: 'Поступило на модерацию'
      }
    ]
  }
];

// Статистика
const stats = {
  total: {
    today: 45,
    week: 320,
    month: 1250
  },
  approved: 68,
  rejected: 22,
  averageTime: '2.5 минуты',
  activity: [
    { date: '2024-01-08', count: 42 },
    { date: '2024-01-09', count: 38 },
    { date: '2024-01-10', count: 45 },
    { date: '2024-01-11', count: 51 },
    { date: '2024-01-12', count: 47 },
    { date: '2024-01-13', count: 53 },
    { date: '2024-01-14', count: 44 }
  ],
  byCategory: [
    { category: 'Смартфоны', count: 156 },
    { category: 'Ноутбуки', count: 89 },
    { category: 'Мебель', count: 67 },
    { category: 'Одежда', count: 45 },
    { category: 'Техника', count: 38 }
  ]
};

// Эндпоинты
app.get('/', (req, res) => {
  res.json({ 
    message: 'API сервер для модерации объявлений',
    version: '1.0.0'
  });
});

// Получить объявления с фильтрацией и пагинацией
app.get('/api/v1/ads', (req, res) => {
  const { 
    page = 1, 
    limit = 10, 
    status, 
    category, 
    minPrice, 
    maxPrice, 
    search,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = req.query;

  let filteredAds = [...ads];

  // Фильтрация
  if (status) {
    const statuses = status.split(',');
    filteredAds = filteredAds.filter(ad => statuses.includes(ad.status));
  }

  if (category && category !== 'all') {
    filteredAds = filteredAds.filter(ad => ad.category === category);
  }

  if (minPrice) {
    filteredAds = filteredAds.filter(ad => ad.price >= parseInt(minPrice));
  }

  if (maxPrice) {
    filteredAds = filteredAds.filter(ad => ad.price <= parseInt(maxPrice));
  }

  if (search) {
    filteredAds = filteredAds.filter(ad => 
      ad.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Сортировка
  filteredAds.sort((a, b) => {
    if (sortBy === 'price') {
      return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
    } else if (sortBy === 'priority') {
      const priorityOrder = { urgent: 3, high: 2, normal: 1, low: 0 };
      return sortOrder === 'asc' 
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : priorityOrder[b.priority] - priorityOrder[a.priority];
    } else {
      return sortOrder === 'asc' 
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  // Пагинация
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedAds = filteredAds.slice(startIndex, endIndex);

  res.json({
    success: true,
    data: paginatedAds,
    total: filteredAds.length,
    page: parseInt(page),
    totalPages: Math.ceil(filteredAds.length / limit),
    hasNext: endIndex < filteredAds.length,
    hasPrev: page > 1
  });
});

// Получить объявление по ID
app.get('/api/v1/ads/:id', (req, res) => {
  const ad = ads.find(a => a.id === req.params.id);
  if (!ad) {
    return res.status(404).json({ error: 'Объявление не найдено' });
  }
  res.json({ success: true, data: ad });
});

// Обновить статус объявления
app.patch('/api/v1/ads/:id', (req, res) => {
  const { status, comment } = req.body;
  const ad = ads.find(a => a.id === req.params.id);
  
  if (!ad) {
    return res.status(404).json({ error: 'Объявление не найдено' });
  }
  
  // Добавляем в историю модерации
  ad.moderationHistory.push({
    id: `mod${Date.now()}`,
    moderatorName: 'Текущий модератор',
    action: status,
    timestamp: new Date().toISOString(),
    comment: comment || ''
  });
  
  ad.status = status;
  console.log(`✅ Статус объявления ${req.params.id} изменен на: ${status}`);
  
  res.json({ success: true, data: ad });
});

// Получить категории
app.get('/api/v1/categories', (req, res) => {
  const categories = [...new Set(ads.map(ad => ad.category))];
  res.json({ success: true, data: categories });
});

// Получить статистику
app.get('/api/v1/stats', (req, res) => {
  res.json({ success: true, data: stats });
});

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log(`📊 Доступные эндпоинты:`);
  console.log(`   GET  /api/v1/ads        - список объявлений`);
  console.log(`   GET  /api/v1/ads/:id    - объявление по ID`);
  console.log(`   PATCH /api/v1/ads/:id   - обновить статус`);
  console.log(`   GET  /api/v1/categories - список категорий`);
  console.log(`   GET  /api/v1/stats      - статистика`);
});