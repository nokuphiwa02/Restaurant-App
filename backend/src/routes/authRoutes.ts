import { Router } from "express";
import { registerUser, login, getAllUsers, getUserById,updateUser} from "../controllers/authControllers";


const router = Router();

router.post("/register", registerUser);
router.post("/login", login);

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
