import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // Students from Students.jsx
    const students = [
        { name: "Alice Johnson", grade: "10th", section: "A", status: "Active", email: "alice@example.com" },
        { name: "Michael Smith", grade: "12th", section: "B", status: "Active", email: "michael@example.com" },
        { name: "Emma Wilson", grade: "9th", section: "A", status: "Inactive", email: "emma@example.com" },
        { name: "James Brown", grade: "11th", section: "C", status: "Active", email: "james@example.com" },
        { name: "Sophia Davis", grade: "10th", section: "B", status: "Active", email: "sophia@example.com" },
        { name: "Lucas Miller", grade: "8th", section: "A", status: "Active", email: "lucas@example.com" },
    ];

    for (const student of students) {
        await prisma.student.upsert({
            where: { email: student.email },
            update: {},
            create: student,
        });
    }

    // Teachers from Teachers.jsx
    const teachers = [
        { name: "Dr. Robert Ford", subject: "Science", email: "robert@school.edu", phone: "+1 234 567 890" },
        { name: "Ms. Dolores", subject: "Mathematics", email: "dolores@school.edu", phone: "+1 987 654 321" },
        { name: "Mr. Bernard", subject: "History", email: "bernard@school.edu", phone: "+1 555 012 345" },
        { name: "Mrs. Maeve", subject: "English", email: "maeve@school.edu", phone: "+1 555 987 654" },
        { name: "Mr. Teddy", subject: "Physical Ed", email: "teddy@school.edu", phone: "+1 555 456 789" },
    ];

    for (const teacher of teachers) {
        await prisma.teacher.upsert({
            where: { email: teacher.email },
            update: {},
            create: teacher,
        });
    }

    // Initial Activities
    const activities = [
        { user: 'John Doe', action: 'Paid tuition fees', details: '$450', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
        { user: 'Sarah Smith', action: 'New student registration', details: 'Pending', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) },
        { user: 'Mr. Anderson', action: 'Submitted grades', details: 'Math 101', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    ];

    for (const activity of activities) {
        await prisma.activity.create({
            data: activity
        });
    }

    console.log('Database seeded successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
