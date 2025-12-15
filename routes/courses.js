const express = require('express');
const router = express.Router();

// Mock course data
const mockCourses = [
  {
    id: 1,
    title: "Complete React Developer Course",
    provider: "Udemy",
    category: "Programming",
    rating: 4.7,
    students: 125000,
    duration: "40 hours",
    level: "Intermediate",
    price: 89.99,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400"
  },
  {
    id: 2,
    title: "Advanced JavaScript Concepts",
    provider: "Coursera",
    category: "Programming",
    rating: 4.8,
    students: 89000,
    duration: "25 hours",
    level: "Advanced",
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400"
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    provider: "Skillshare",
    category: "Design",
    rating: 4.6,
    students: 56000,
    duration: "15 hours",
    level: "Beginner",
    price: 49.99,
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400"
  },
  {
    id: 4,
    title: "Python for Data Science",
    provider: "DataCamp",
    category: "Programming",
    rating: 4.9,
    students: 203000,
    duration: "50 hours",
    level: "Intermediate",
    price: 149.99,
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400"
  },
  {
    id: 5,
    title: "Digital Marketing Masterclass",
    provider: "LinkedIn Learning",
    category: "Business",
    rating: 4.5,
    students: 78000,
    duration: "30 hours",
    level: "Beginner",
    price: 99.99,
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400"
  },
  {
    id: 6,
    title: "Spanish for Beginners",
    provider: "Babbel",
    category: "Languages",
    rating: 4.7,
    students: 145000,
    duration: "20 hours",
    level: "Beginner",
    price: 0,
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400"
  },
  {
    id: 7,
    title: "Guitar Mastery Course",
    provider: "MasterClass",
    category: "Music",
    rating: 4.8,
    students: 92000,
    duration: "35 hours",
    level: "All Levels",
    price: 180,
    thumbnail: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400"
  },
  {
    id: 8,
    title: "Yoga for Flexibility",
    provider: "Glo",
    category: "Fitness",
    rating: 4.6,
    students: 67000,
    duration: "12 hours",
    level: "Beginner",
    price: 29.99,
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400"
  }
];

// @route   GET /api/courses/popular
// @desc    Get popular courses
// @access  Public
router.get('/popular', (req, res) => {
  try {
    res.json({
      success: true,
      data: mockCourses,
      count: mockCourses.length
    });
  } catch (error) {
    console.error('Get popular courses error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching courses' 
    });
  }
});

// @route   GET /api/courses/search?q=query
// @desc    Search courses
// @access  Public
router.get('/search', (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.json({
        success: true,
        data: mockCourses,
        query: '',
        count: mockCourses.length
      });
    }

    const filtered = mockCourses.filter(course => 
      course.title.toLowerCase().includes(q.toLowerCase()) ||
      course.category.toLowerCase().includes(q.toLowerCase()) ||
      course.provider.toLowerCase().includes(q.toLowerCase())
    );

    res.json({
      success: true,
      data: filtered,
      query: q,
      count: filtered.length
    });
  } catch (error) {
    console.error('Search courses error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error searching courses' 
    });
  }
});

// @route   GET /api/courses/category/:category
// @desc    Get courses by category
// @access  Public
router.get('/category/:category', (req, res) => {
  try {
    const { category } = req.params;
    
    const filtered = mockCourses.filter(course => 
      course.category.toLowerCase() === category.toLowerCase()
    );

    res.json({
      success: true,
      data: filtered,
      category,
      count: filtered.length
    });
  } catch (error) {
    console.error('Get category courses error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching courses by category' 
    });
  }
});

module.exports = router;