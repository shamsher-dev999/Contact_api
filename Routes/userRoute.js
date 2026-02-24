import express from 'express';
import { login, register } from '../Controllers/user.js';

const router = express.Router();


//user register
//@api des = user register
//@api method = post
//@end point = /api/user/register
router.post('/register',register);

//user login
//@api des = user login
//@api method = post
//@end point = /api/user/login
router.post('/login',login);

export default router;