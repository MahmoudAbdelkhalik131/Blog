import { Document } from "mongoose";
interface Blog extends Document {
  readonly title: string;
  readonly body: string;
}
export default Blog;
