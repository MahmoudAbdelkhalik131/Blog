import Blog from "./blog.interface";
import blogSchema from "./blog.schema";
import asyncHandler from "express-async-handler";
import { Request, Response, NextFunction } from "express";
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
      res.status(200).json({ data: project });
    }
  );
}
const projectServices = new ProjectServices();
export default projectServices;
