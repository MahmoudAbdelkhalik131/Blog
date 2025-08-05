import { Router } from "express";
import userValidation from "./user.validation";
import userService from "./user.service";
const usersRouter = Router();

usersRouter.post("/register", userValidation.register, userService.register);
usersRouter.post("/login", userValidation.login, userService.login);

export default usersRouter;
