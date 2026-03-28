import dotenv from 'dotenv';
dotenv.config()
import Routes from "./index";
import DbConnection from "./Config/database";
import express from 'express'

import RateLimiter from "./src/middlewares/ratelimiter";

const App:express.Application =express()
App.use(express.json())
DbConnection()
App.use(RateLimiter)
Routes(App)
App.listen(process.env.PORT,()=>{
    console.log(`Server started on port ${process.env.PORT}`);
})
