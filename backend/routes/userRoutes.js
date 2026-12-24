
const express = require('express');
const router = express.Router();

const verifyToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const {
    getAllUsers,
    createUser,
    addTeacherProfile,
    updateUser,
    deleteUser,
    removeAdminTeacherProfile
} = require('../controllers/userController');

// All routes below require a valid Admin session.
router.use(verifyToken, authorizeRoles('Admin'));

router.get('/dashboard-stats', async (req, res) => {
  try {
    const db = require('../config/db');

    const [[students]] = await db.query(
      'SELECT COUNT(*) AS total FROM students'
    );

    const [[teachers]] = await db.query(
      'SELECT COUNT(*) AS total FROM teachers'
    );

    const [[courses]] = await db.query(
      'SELECT COUNT(*) AS total FROM courses'
    );

    res.json({
      totalStudents: students.total,
      totalTeachers: teachers.total,
      totalCourses: courses.total
    });
  } catch (error) {
    console.error('Dashboard statistics error:', error);
    res.status(500).json({
      message: 'Failed to fetch dashboard statistics'
    });
  }
});

// View all users
router.get('/', getAllUsers);

// Create Student or Teacher
router.post('/', createUser);

// Add teacher profile to an existing Admin
router.post('/:userId/teacher-profile', addTeacherProfile);

// Edit user
router.put('/:userId', updateUser);

// Delete Student or Teacher account
router.delete('/:userId', deleteUser);

// Remove only an Admin's teacher profile
router.delete('/:userId/teacher-profile', removeAdminTeacherProfile);

module.exports = router;
