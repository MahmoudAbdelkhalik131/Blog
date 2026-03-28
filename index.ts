import  express  from "express"
import blogRouter from "./src/Blogs/blog.routes"
import usersRouter from "./src/Users/user.route"
import { error } from "console"
import errorHandler from "./src/middlewares/errorHandler"
import { handleUploadError } from "./src/middlewares/upload.middleware"
const Routes=(app:express.Application)=>{
app.use('/api/v1/blog',blogRouter)
app.use('/api/v1/user',usersRouter)
app.use(errorHandler)
}
export default Routes