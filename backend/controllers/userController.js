
const bcrypt = require('bcryptjs');
const db = require('../config/db');

// GET ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const [users] = await db.query(`
            SELECT
                u.user_id,
                u.name,
                u.email,
                u.role,
                s.student_id,
                s.student_number,
                s.program,
                s.year,
                s.semester,
                t.teacher_id,
                t.department
            FROM users u
            LEFT JOIN students s ON u.user_id = s.user_id
            LEFT JOIN teachers t ON u.user_id = t.user_id
            ORDER BY u.user_id DESC
        `);

        res.json(users);

    } catch (error) {
        console.error('Get users error:', error.message);
        res.status(500).json({ message: 'Unable to fetch users.' });
    }
};


// CREATE STUDENT OR TEACHER
const createUser = async (req, res) => {
    const {
        name,
        email,
        password,
        role,
        student_number,
        program,
        year,
        semester,
        department
    } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({
            message: 'Name, email, password and role are required.'
        });
    }

    if (!['Student', 'Teacher'].includes(role)) {
        return res.status(400).json({
            message: 'Only Student and Teacher accounts can be created here.'
        });
    }

    if (role === 'Student' && !student_number) {
        return res.status(400).json({
            message: 'Student number is required.'
        });
    }

    const connection = await db.getConnection();
    let transactionStarted = false;

    try {
        await connection.beginTransaction();
        transactionStarted = true;

        const [existing] = await connection.query(
            'SELECT user_id FROM users WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            await connection.rollback();
            transactionStarted = false;

            return res.status(409).json({
                message: 'Email already exists.'
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const [result] = await connection.query(
            `INSERT INTO users (name, email, password_hash, role)
             VALUES (?, ?, ?, ?)`,
            [name, email, passwordHash, role]
        );

        const userId = result.insertId;

        if (role === 'Student') {
            await connection.query(
                `INSERT INTO students
                 (user_id, student_number, program, year, semester)
                 VALUES (?, ?, ?, ?, ?)`,
                [
                    userId,
                    student_number,
                    program || null,
                    year || null,
                    semester || null
                ]
            );
        }

        if (role === 'Teacher') {
            await connection.query(
                `INSERT INTO teachers (user_id, department)
                 VALUES (?, ?)`,
                [userId, department || null]
            );
        }

        await connection.commit();
        transactionStarted = false;

        res.status(201).json({
            message: `${role} account created successfully.`,
            user_id: userId
        });

    } catch (error) {
        if (transactionStarted) {
            await connection.rollback();
        }

        console.error('Create user error:', error.message);

        res.status(500).json({
            message: 'Unable to create user.'
        });

    } finally {
        connection.release();
    }
};


// ADD TEACHER PROFILE TO AN EXISTING ADMIN
const addTeacherProfile = async (req, res) => {
    const { userId } = req.params;
    const { department } = req.body;

    try {
        const [users] = await db.query(
            'SELECT user_id, role FROM users WHERE user_id = ?',
            [userId]
        );

        if (users.length === 0 || users[0].role !== 'Admin') {
            return res.status(404).json({
                message: 'Admin account not found.'
            });
        }

        const [existing] = await db.query(
            'SELECT teacher_id FROM teachers WHERE user_id = ?',
            [userId]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: 'This Admin already has a teacher profile.'
            });
        }

        const [result] = await db.query(
            'INSERT INTO teachers (user_id, department) VALUES (?, ?)',
            [userId, department || null]
        );

        res.status(201).json({
            message: 'Teacher profile added to Admin successfully.',
            teacher_id: result.insertId
        });

    } catch (error) {
        console.error('Add teacher profile error:', error.message);
        res.status(500).json({
            message: 'Unable to add teacher profile.'
        });
    }
};

// EDIT USER DETAILS
const updateUser = async (req, res) => {
    const { userId } = req.params;
    const {
        name,
        email,
        student_number,
        program,
        year,
        semester,
        department
    } = req.body;

    let connection;
    let transactionStarted = false;

    try {
        connection = await db.getConnection();
        await connection.beginTransaction();
        transactionStarted = true;

        const [users] = await connection.query(
            'SELECT user_id, name, email, role FROM users WHERE user_id = ?',
            [userId]
        );

        if (users.length === 0) {
            await connection.rollback();
            transactionStarted = false;
            return res.status(404).json({ message: 'User not found.' });
        }

        const user = users[0];

        if (user.role === 'Admin') {
            await connection.rollback();
            transactionStarted = false;
            return res.status(403).json({
                message: 'Admin account details cannot be edited here.'
            });
        }

        if (
            (name !== undefined && !name?.trim()) ||
            (email !== undefined && !email?.trim()) ||
            (student_number !== undefined && !student_number?.trim())
        ) {
            await connection.rollback();
            transactionStarted = false;
            return res.status(400).json({
                message: 'Name, email and student number cannot be empty.'
            });
        }

        if (email && email !== user.email) {
            const [duplicate] = await connection.query(
                'SELECT user_id FROM users WHERE email = ? AND user_id <> ?',
                [email, userId]
            );

            if (duplicate.length > 0) {
                await connection.rollback();
                transactionStarted = false;
                return res.status(409).json({
                    message: 'Email already belongs to another account.'
                });
            }
        }

        await connection.query(
            'UPDATE users SET name = ?, email = ? WHERE user_id = ?',
            [name ?? user.name, email ?? user.email, userId]
        );

        if (user.role === 'Student') {
            const [students] = await connection.query(
                `SELECT student_number, program, year, semester
                 FROM students WHERE user_id = ?`,
                [userId]
            );

            if (students.length === 0) {
                await connection.rollback();
                transactionStarted = false;
                return res.status(409).json({
                    message: 'Student profile not found.'
                });
            }

            const student = students[0];

            await connection.query(
                `UPDATE students
                 SET student_number = ?, program = ?, year = ?, semester = ?
                 WHERE user_id = ?`,
                [
                    student_number ?? student.student_number,
                    program !== undefined ? program : student.program,
                    year !== undefined ? year : student.year,
                    semester !== undefined ? semester : student.semester,
                    userId
                ]
            );
        }

        if (user.role === 'Teacher') {
            const [teachers] = await connection.query(
                'SELECT department FROM teachers WHERE user_id = ?',
                [userId]
            );

            if (teachers.length === 0) {
                await connection.rollback();
                transactionStarted = false;
                return res.status(409).json({
                    message: 'Teacher profile not found.'
                });
            }

            await connection.query(
                'UPDATE teachers SET department = ? WHERE user_id = ?',
                [
                    department !== undefined
                        ? department
                        : teachers[0].department,
                    userId
                ]
            );
        }

        await connection.commit();
        transactionStarted = false;

        return res.json({
            message: 'User updated successfully.'
        });

    } catch (error) {
        if (transactionStarted) {
            await connection.rollback();
        }

        console.error('Update user error:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email or student number already exists.'
            });
        }

        return res.status(500).json({
            message: 'Unable to update user.'
        });

    } finally {
        if (connection) connection.release();
    }
};


// DELETE STUDENT OR TEACHER ACCOUNT SAFELY
const deleteUser = async (req, res) => {
    const { userId } = req.params;

    const connection = await db.getConnection();
    let transactionStarted = false;

    try {
        await connection.beginTransaction();
        transactionStarted = true;

        const [users] = await connection.query(
            'SELECT user_id, role FROM users WHERE user_id = ?',
            [userId]
        );

        if (users.length === 0) {
            await connection.rollback();
            transactionStarted = false;

            return res.status(404).json({
                message: 'User not found.'
            });
        }

        const user = users[0];

        if (user.role === 'Admin') {
            await connection.rollback();
            transactionStarted = false;

            return res.status(403).json({
                message: 'Admin accounts cannot be deleted here.'
            });
        }

        if (
            req.user &&
            Number(req.user.user_id) === Number(userId)
        ) {
            await connection.rollback();
            transactionStarted = false;

            return res.status(403).json({
                message: 'You cannot delete your own account.'
            });
        }

        if (user.role === 'Student') {
            const checks = [
                ['attendance', 'student_id'],
                ['enrolments', 'student_id'],
                ['marks', 'student_id'],
                ['submissions', 'student_id']
            ];

            for (const [table, column] of checks) {
                const [rows] = await connection.query(
                    `SELECT 1 FROM ${table} s
                     JOIN students st ON s.${column} = st.student_id
                     WHERE st.user_id = ? LIMIT 1`,
                    [userId]
                );

                if (rows.length > 0) {
                    await connection.rollback();
                    transactionStarted = false;

                    return res.status(409).json({
                        message: 'Student has academic records. Deletion is blocked.'
                    });
                }
            }

            await connection.query(
                'DELETE FROM students WHERE user_id = ?',
                [userId]
            );
        }

        if (user.role === 'Teacher') {
            const [courses] = await connection.query(
                `SELECT course_id FROM courses c
                 JOIN teachers t ON c.teacher_id = t.teacher_id
                 WHERE t.user_id = ? LIMIT 1`,
                [userId]
            );

            if (courses.length > 0) {
                await connection.rollback();
                transactionStarted = false;

                return res.status(409).json({
                    message: 'Teacher has assigned courses. Remove course assignments first.'
                });
            }

            await connection.query(
                'DELETE FROM teachers WHERE user_id = ?',
                [userId]
            );
        }

        await connection.query(
            'DELETE FROM users WHERE user_id = ?',
            [userId]
        );

        await connection.commit();
        transactionStarted = false;

        res.json({ message: 'User deleted successfully.' });

    } catch (error) {
        if (transactionStarted) {
            await connection.rollback();
        }

        console.error('Delete user error:', error.message);
        res.status(500).json({
            message: 'Unable to delete user.'
        });

    } finally {
        connection.release();
    }
};


// REMOVE ONLY AN ADMIN'S TEACHER PROFILE
const removeAdminTeacherProfile = async (req, res) => {
    const { userId } = req.params;

    try {
        const [users] = await db.query(
            'SELECT user_id, role FROM users WHERE user_id = ?',
            [userId]
        );

        if (users.length === 0 || users[0].role !== 'Admin') {
            return res.status(404).json({
                message: 'Admin account not found.'
            });
        }

        const [teachers] = await db.query(
            `SELECT teacher_id FROM teachers WHERE user_id = ?`,
            [userId]
        );

        if (teachers.length === 0) {
            return res.status(404).json({
                message: 'Teacher profile not found.'
            });
        }

        const teacherId = teachers[0].teacher_id;

        const [courses] = await db.query(
            'SELECT course_id FROM courses WHERE teacher_id = ? LIMIT 1',
            [teacherId]
        );

        if (courses.length > 0) {
            return res.status(409).json({
                message: 'Remove assigned courses before removing this teacher profile.'
            });
        }

        await db.query(
            'DELETE FROM teachers WHERE user_id = ?',
            [userId]
        );

        res.json({
            message: 'Admin teacher profile removed. Admin account remains active.'
        });

    } catch (error) {
        console.error('Remove teacher profile error:', error.message);
        res.status(500).json({
            message: 'Unable to remove teacher profile.'
        });
    }
};


module.exports = {
    getAllUsers,
    createUser,
    addTeacherProfile,
    updateUser,
    deleteUser,
    removeAdminTeacherProfile
};
