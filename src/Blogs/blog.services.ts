import Blog from "./blog.interface";
import blogSchema from "./blog.schema";
import asyncHandler from "express-async-handler";
import { Request, Response, NextFunction } from "express";
import Logger from "../middlewares/logger";
import { cloudinary, uploadToCloudinary } from "../middlewares/cloudinary";
class ProjectServices {
  getAll = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const project: Blog[] | null = await blogSchema.find();
      if (!project) res.json({ message: "OPSss THERE IS NO DATA" });
      res.status(200).json({ data: project });
    }
  );
  create = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const project: Blog = await blogSchema.create(req.body);
      if(!req.files){
        Logger("No file uploaded for this blog post", "warn");
        return next(new Error("No file uploaded for this blog post"));
      }
     const files = Array.isArray(req.files) ? req.files : Object.values(req.files).flat();
    const uploadPromises = files.map((file: Express.Multer.File) => uploadToCloudinary(file));
    const results = await Promise.all(uploadPromises);
      project.imageUrl = results.map((r:{secure_url:string}) => r.secure_url);
      await project.save()
      res.status(201).json({ data: project });
    }
  );
  deleteOne = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      await blogSchema.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Item deleted succefully" });
    }
  );
  getOne = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const project: Blog | null = await blogSchema.findById(req.params.id);
      if (!project) {
        return next(new Error("AAAAAAAA"));
      }

      res.status(200).json({ data: project });
    }
  );
  updateOne = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const project: Blog | null = await blogSchema.findByIdAndUpdate(
        { _id: req.params.id },
        req.body,
        { new: true }
      );
      Logger(`Blog with id ${req.params.id} has been updated`, "info", );
      res.status(200).json({ data: project });
    }
  );
}
const projectServices = new ProjectServices();
export default projectServices;
