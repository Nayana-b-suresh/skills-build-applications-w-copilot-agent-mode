import mongoose from 'mongoose';
import { Activity } from '../models/activity.js';
import { Leaderboard } from '../models/leaderboard.js';
import { Team } from '../models/team.js';
import { User } from '../models/user.js';
import { Workout } from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        await Promise.all([
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            User.deleteMany({}),
            Team.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const [trailblazers, summitSeekers] = await Team.create([
            {
                name: 'Trailblazers',
                description: 'A team focused on steady progress and outdoor adventures.',
                color: '#198754',
            },
            {
                name: 'Summit Seekers',
                description: 'A team chasing challenging goals together.',
                color: '#0d6efd',
            },
        ]);
        const [maya, jordan, priya, alex] = await User.create([
            {
                username: 'maya-chen',
                email: 'maya.chen@example.com',
                displayName: 'Maya Chen',
                team: trailblazers._id,
            },
            {
                username: 'jordan-rivera',
                email: 'jordan.rivera@example.com',
                displayName: 'Jordan Rivera',
                team: trailblazers._id,
            },
            {
                username: 'priya-shah',
                email: 'priya.shah@example.com',
                displayName: 'Priya Shah',
                team: summitSeekers._id,
            },
            {
                username: 'alex-morgan',
                email: 'alex.morgan@example.com',
                displayName: 'Alex Morgan',
                team: summitSeekers._id,
            },
        ]);
        await Activity.create([
            {
                user: maya._id,
                type: 'run',
                durationMinutes: 36,
                distanceKilometers: 5.2,
                calories: 410,
                completedAt: new Date('2026-08-18T07:30:00Z'),
            },
            {
                user: jordan._id,
                type: 'strength',
                durationMinutes: 45,
                calories: 330,
                completedAt: new Date('2026-08-18T18:00:00Z'),
            },
            {
                user: priya._id,
                type: 'cycle',
                durationMinutes: 52,
                distanceKilometers: 18.4,
                calories: 520,
                completedAt: new Date('2026-08-19T06:45:00Z'),
            },
            {
                user: alex._id,
                type: 'swim',
                durationMinutes: 40,
                distanceKilometers: 1.6,
                calories: 380,
                completedAt: new Date('2026-08-19T17:15:00Z'),
            },
        ]);
        await Leaderboard.create([
            { user: maya._id, team: trailblazers._id, points: 920, rank: 1 },
            { user: priya._id, team: summitSeekers._id, points: 870, rank: 2 },
            { user: jordan._id, team: trailblazers._id, points: 760, rank: 3 },
            { user: alex._id, team: summitSeekers._id, points: 690, rank: 4 },
        ]);
        await Workout.create([
            {
                name: 'Morning Endurance Run',
                category: 'cardio',
                difficulty: 'intermediate',
                durationMinutes: 35,
                description: 'A progressive run with a relaxed warm-up and a strong finish.',
            },
            {
                name: 'Full-Body Strength Circuit',
                category: 'strength',
                difficulty: 'beginner',
                durationMinutes: 30,
                description: 'A balanced circuit covering the major movement patterns.',
            },
            {
                name: 'Post-Workout Mobility',
                category: 'mobility',
                difficulty: 'beginner',
                durationMinutes: 15,
                description: 'Gentle mobility work for hips, shoulders, and the spine.',
            },
        ]);
        console.log('Connected to octofit_db');
        console.log('Seeded users, teams, activities, leaderboard, and workouts');
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exitCode = 1;
    }
    finally {
        await mongoose.disconnect();
    }
}
seedDatabase();
