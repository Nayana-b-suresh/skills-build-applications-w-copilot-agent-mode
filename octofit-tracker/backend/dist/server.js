import express from 'express';
import './config/database.js';
import { Activity } from './models/activity.js';
import { Leaderboard } from './models/leaderboard.js';
import { Team } from './models/team.js';
import { User } from './models/user.js';
import { Workout } from './models/workout.js';
const app = express();
const port = 8000;
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(express.json());
app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok', service: 'octofit-tracker-api', apiBaseUrl });
});
app.get('/api/config', (_request, response) => {
    response.json({ apiBaseUrl });
});
app.get('/api/users/', async (_request, response) => {
    const users = await User.find().populate('team').lean();
    response.json(users);
});
app.get('/api/teams/', async (_request, response) => {
    const teams = await Team.find().lean();
    response.json(teams);
});
app.get('/api/activities/', async (_request, response) => {
    const activities = await Activity.find().populate('user').lean();
    response.json(activities);
});
app.get('/api/leaderboard/', async (_request, response) => {
    const leaderboard = await Leaderboard.find().sort({ rank: 1 }).populate('user team').lean();
    response.json(leaderboard);
});
app.get('/api/workouts/', async (_request, response) => {
    const workouts = await Workout.find().lean();
    response.json(workouts);
});
app.listen(port, () => {
    console.log(`OctoFit Tracker API listening on port ${port}`);
});
