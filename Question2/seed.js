require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Book = require('./src/models/Book');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing seed users (admin & librarian only)
    await User.deleteMany({
      email: { $in: ['admin@library.com', 'librarian@library.com'] },
    });

    // Create Admin account
    const admin = await User.create({
      name: 'Library Admin',
      email: 'admin@library.com',
      password: 'Admin@1234',
      role: 'admin',
      status: 'active',
    });
    console.log(`Admin created: ${admin.email}`);

    // Create Librarian account
    const librarian = await User.create({
      name: 'Library Librarian',
      email: 'librarian@library.com',
      password: 'Lib@1234',
      role: 'librarian',
      status: 'active',
    });
    console.log(`Librarian created: ${librarian.email}`);

    // Seed sample books if none exist
    const bookCount = await Book.countDocuments();
    if (bookCount === 0) {
      const sampleBooks = [
        {
          title: 'Introduction to Algorithms',
          author: 'Thomas H. Cormen',
          isbn: '978-0262033848',
          category: 'Computer Science',
          description: 'A comprehensive introduction to algorithms.',
          totalCopies: 5,
          availableCopies: 5,
          publishedYear: 2009,
        },
        {
          title: 'Clean Code',
          author: 'Robert C. Martin',
          isbn: '978-0132350884',
          category: 'Software Engineering',
          description: 'A handbook of agile software craftsmanship.',
          totalCopies: 3,
          availableCopies: 3,
          publishedYear: 2008,
        },
        {
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          isbn: '978-0743273565',
          category: 'Fiction',
          description: 'A classic American novel set in the Jazz Age.',
          totalCopies: 4,
          availableCopies: 4,
          publishedYear: 1925,
        },
      ];

      await Book.insertMany(sampleBooks);
      console.log(`${sampleBooks.length} sample books seeded.`);
    } else {
      console.log(`Books already exist (${bookCount}). Skipping book seed.`);
    }

    console.log('\n--- Seeding completed successfully ---');
    console.log('Admin credentials:    admin@library.com / Admin@1234');
    console.log('Librarian credentials: librarian@library.com / Lib@1234');

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedData();
