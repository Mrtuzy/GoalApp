import express from 'express';
import { 
    getGoals,
    createGoal,
    updateGoal,
    deleteGoal
} from '../controllers/goalControllers.js';
import { protect } from '../middlewares/authHandler.js';
const router = express.Router();

router.route('/').all(protect).get(getGoals).post(createGoal);

router.route('/:id').all(protect).put(updateGoal).delete(deleteGoal);

export default router;