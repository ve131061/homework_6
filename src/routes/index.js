//const express = require('express');
import express from "express";
const router = express.Router();
import {getList} from '../controllers/userController.js';
import {postSend} from '../controllers/userController.js';

//const userController = require('../controllers/userController');
//import userController from '../controllers/userController.js';

router.get('/dialog/list', getList);
router.post('/dialog/send', postSend);
//router.get('/post/feed', userController.getPostFeed);
//router.post('/post/create', userController.postCreate);
//router.get('/user/search', userController.getUserSearch);
//router.post('/login', userController.loginUser);

export {router};
