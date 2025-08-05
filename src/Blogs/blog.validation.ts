import { body, param } from "express-validator";
import blogSchema from "./blog.schema";
import validatorMiddleware from "../middlewares/validation.middleware";
import Project from "./blog.interface";

class ProjectValidation {
  updateOne = [
    param("id").isMongoId().withMessage("Invaild Id"),
    body("title")
      .optional()
      .custom(async (val) => {
        const project = await blogSchema.findOne({ name: val });
        if (project) throw new Error("this Project Exits already");
      }),
   
    body("body")
      .optional()
      .isEmpty()
      .withMessage("this field cann't be Empty"),
    validatorMiddleware,
  ];
  getone = [
    param("id")
      .notEmpty()
      .isMongoId()
      .withMessage("Invaild Id")
      .custom(async (val, { req }) => {
        const project: Project | null = await blogSchema.findById(val);
        if (!project) {
          return new Error("There NO PROJECT");
        }
        return true;
      }),
    validatorMiddleware,
  ];
  deleteOne = [
    param("id").isMongoId().withMessage("Invaild Id"),
    validatorMiddleware,
  ];
  create = [
    body("title")
      .notEmpty()
      .withMessage("this field is required")
      .custom(async (val) => {
        const project = await blogSchema.findOne({ title: val });
        if (project) throw new Error("this Project Exits already");
        return true;
      }),
   
    body("body").notEmpty().withMessage("this field cann't be Empty"),
    validatorMiddleware,
  ];
}
const projectValidation = new ProjectValidation();
export default projectValidation;
