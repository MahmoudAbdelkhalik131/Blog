import mongoose from "mongoose";
import Blog from "./blog.interface";
const BlogSchema = new mongoose.Schema<Blog>(
  {
    title: { type: String, unique: true },
    body: { type: String },
    imageUrl:{type:[String]}
  },
  { timestamps: true }
);
const blogSchema = mongoose.model<Blog>("blog", BlogSchema);
export default blogSchema;
