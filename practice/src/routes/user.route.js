import { Router } from "express";
import { User } from "../models/user.model.js";
import {createUser,getAllUsers,deleteUser,findUser} from "../controllers/user.controller.js"
const router = Router();


router.route('/').post( createUser)

router.get('/',getAllUsers)

router.route('/:id')
.get(findUser)
.delete(deleteUser)

export default router;