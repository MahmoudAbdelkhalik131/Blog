import { Router } from "express";
import projectServices from "./blog.services";
import projectValidation from "./blog.validation";
import auth from "../auth/auth.middleware";
import { uploadMulti, handleUploadError } from "../middlewares/upload.middleware";
export const blogRouter: Router = Router({});
blogRouter.post(
  "/",
  auth.verifyToken,
  uploadMulti,
  projectValidation.create,
  projectServices.create
);
blogRouter.route("/").get(auth.verifyToken, projectServices.getAll);
blogRouter
  .route("/:id")
  .get(auth.verifyToken, projectValidation.getone, projectServices.getOne)
  .put(
    auth.verifyToken,
    projectValidation.updateOne,
    projectServices.updateOne
  )
  .delete(
    auth.verifyToken,
    projectValidation.deleteOne,
    projectServices.deleteOne
  );
export default blogRouter;
