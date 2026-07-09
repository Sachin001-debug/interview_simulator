import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { registerForm } from '../controller/interViewForm.js';
import { generateQuestions } from '../controller/interviewQn.js';

const interviewRoute = express.Router();

interviewRoute.post("/interview-form", authMiddleware, registerForm);
interviewRoute.post("/generate-questions",authMiddleware, generateQuestions);

export  default interviewRoute;