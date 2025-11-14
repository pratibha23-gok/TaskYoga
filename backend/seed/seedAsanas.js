import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Sequence from '../models/Sequence.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ Connected to MongoDB');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Sequence.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Admin@123',
      role: 'admin',
    });
    console.log('✓ Admin user created:', adminUser.email);

    // Create sample user
    const sampleUser = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'User@123',
      role: 'user',
    });
    console.log('✓ Sample user created:', sampleUser.email);

    // 20-minute Easy sequence (1200 seconds) - 5 asanas × 240s each
    const easySequence = await Sequence.create({
      name: '20-min Sequence — Easy',
      description: 'A gentle and beginner-friendly 20-minute yoga sequence perfect for relaxation and flexibility.',
      intensity: 'Easy',
      asanas: [
        {
          name: 'Tadasana (Mountain Pose)',
          description: 'Stand with feet together, grounding energy through all four corners of your feet.',
          duration: 240, // 4 min
        },
        {
          name: 'Cat-Cow Stretch',
          description: 'Flow between cat and cow poses to warm up the spine and release tension.',
          duration: 240, // 4 min
        },
        {
          name: 'Downward Dog',
          description: 'Classic inversion to build strength and flexibility in shoulders and hamstrings.',
          duration: 240, // 4 min
        },
        {
          name: 'Child\'s Pose',
          description: 'Restorative pose to calm the mind and gently stretch the back.',
          duration: 240, // 4 min
        },
        {
          name: 'Shavasana (Corpse Pose)',
          description: 'Final relaxation pose to integrate the benefits of your practice.',
          duration: 240, // 4 min
        },
      ],
      createdBy: adminUser._id,
    });
    console.log('✓ Easy sequence created:', easySequence.name, `(${easySequence.duration}s)`);

    // 20-minute Medium sequence (1200 seconds) - 5 asanas × 240s each
    const mediumSequence = await Sequence.create({
      name: '20-min Sequence — Medium',
      description: 'A balanced flow sequence combining strength, flexibility, and mindfulness for intermediate practitioners.',
      intensity: 'Medium',
      asanas: [
        {
          name: 'Sun Salutation A',
          description: 'Dynamic warm-up sequence to build heat and connect breath with movement.',
          duration: 240, // 4 min
        },
        {
          name: 'Warrior I & II',
          description: 'Standing poses to build leg strength and improve balance and stability.',
          duration: 240, // 4 min
        },
        {
          name: 'Triangle Pose',
          description: 'Lateral stretching pose to open the sides of the body and strengthen legs.',
          duration: 240, // 4 min
        },
        {
          name: 'Tree Pose',
          description: 'Balance pose to improve focus and strengthen the ankles and thighs.',
          duration: 240, // 4 min
        },
        {
          name: 'Supported Bridge Pose',
          description: 'Backbend to strengthen the back, glutes, and improve spine mobility.',
          duration: 240, // 4 min
        },
      ],
      createdBy: adminUser._id,
    });
    console.log('✓ Medium sequence created:', mediumSequence.name, `(${mediumSequence.duration}s)`);

    // 20-minute Hard sequence (1200 seconds) - 5 asanas × 240s each
    const hardSequence = await Sequence.create({
      name: '20-min Sequence — Hard',
      description: 'An advanced, challenging flow designed for experienced yogis to build strength and deepen practice.',
      intensity: 'Hard',
      asanas: [
        {
          name: 'Vinyasa Flow',
          description: 'Continuous flowing sequence linking breath with powerful movements.',
          duration: 240, // 4 min
        },
        {
          name: 'Chaturanga & Arm Balances',
          description: 'Challenging arm balance poses to build upper body strength and core stability.',
          duration: 240, // 4 min
        },
        {
          name: 'Standing Splits',
          description: 'Deep hamstring and hip opener requiring balance and flexibility.',
          duration: 240, // 4 min
        },
        {
          name: 'Handstand Progression',
          description: 'Advanced inversion work to build shoulder and core strength.',
          duration: 240, // 4 min
        },
        {
          name: 'Deep Hip Openers',
          description: 'Pigeon pose and similar deep stretches to release hip tension.',
          duration: 240, // 4 min
        },
      ],
      createdBy: adminUser._id,
    });
    console.log('✓ Hard sequence created:', hardSequence.name, `(${hardSequence.duration}s)`);

    console.log('\n✓ Database seeding completed successfully!');
    console.log('\nTest credentials:');
    console.log('Admin:  admin@example.com / Admin@123');
    console.log('User:   user@example.com / User@123');

    process.exit(0);
  } catch (error) {
    console.error('✗ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
