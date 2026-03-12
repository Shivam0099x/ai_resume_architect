import express from 'express';
import { 
    register, 
    login, 
    logout, 
    getMyProfile, 
    updatePassword 
} from '../controllers/auth.controllers.js';
import { protectRoute } from '../middlewares/protectRoute.js';

const router = express.Router();


router.post('/register', register);
router.post('/login', login);

router.post('/logout', protectRoute, logout);
router.get('/myprofile', protectRoute, getMyProfile);
router.put('/update-password', protectRoute, updatePassword);

export default router;