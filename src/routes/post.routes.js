import { Router } from 'express';
import postController from '../controllers/post.controller.js';
import accountController from '../controllers/account.controller.js';
import validate from "../middlewares/validation.middleware.js";

const router = Router();

router.post('/post/:author', validate('createPost'), postController.createPost);
router.get('/post/:id', postController.getPostById);
router.delete('/post/:id', postController.deletePost);
router.patch('/post/:id/like', postController.addLike);
router.get('/posts/author/:author', postController.getPostsByAuthor);
router.patch('/post/:id/comment/:commenter', validate('addComment'), postController.addComment);
router.get('/posts/tags', postController.getPostsByTags);
router.get('/posts/period', validate('dateFormat', 'query'), postController.getPostsByPeriod);
router.patch('/post/:id', validate('updatePost'), postController.updatePost);

router.post('/register', validate('createUser'), accountController.createUser);
router.get('/user/:login', accountController.getUserByLogin);
router.delete('/user/:login', accountController.deleteUser);
router.patch('/user/:login/role/:role', validate('addRole', 'params'), accountController.addRole);
router.patch('/user/:login', validate('updateUser'), accountController.updateUser);
router.delete('/user/:login/role/:role', validate('addRole', 'params'), accountController.deleteRole);

export default router;