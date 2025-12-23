import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('School Management System API is running');
});

// Get all students
app.get('/api/students', async (req, res) => {
    try {
        const students = await prisma.student.findMany({
            orderBy: { name: 'asc' }
        });
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

// Add a student
app.post('/api/students', async (req, res) => {
    try {
        const student = await prisma.student.create({
            data: req.body
        });
        // Create activity
        await prisma.activity.create({
            data: {
                user: 'Admin', // In a real app this would be current user
                action: 'New student registration',
                details: student.name
            }
        });
        res.json(student);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create student' });
    }
});

// Get all teachers
app.get('/api/teachers', async (req, res) => {
    try {
        const teachers = await prisma.teacher.findMany({
            orderBy: { name: 'asc' }
        });
        res.json(teachers);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch teachers' });
    }
});

// Get activities
app.get('/api/activities', async (req, res) => {
    try {
        const activities = await prisma.activity.findMany({
            take: 10,
            orderBy: { timestamp: 'desc' }
        });
        // Serialize timestamps to readable relative time strings could be done here, 
        // but better to let frontend handle formatting timestamps.
        // For now, let's just return as is.
        res.json(activities);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch activities' });
    }
});

// Get dashboard stats
app.get('/api/dashboard', async (req, res) => {
    try {
        const studentCount = await prisma.student.count();
        const teacherCount = await prisma.teacher.count();
        const activityCount = await prisma.activity.count(); // Just a dummy metric for third card

        res.json({
            students: { value: studentCount, change: '+12%' },
            teachers: { value: teacherCount, change: '+4%' },
            events: { value: 12, change: '+2%' } // Static for now as we don't have events model yet
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
