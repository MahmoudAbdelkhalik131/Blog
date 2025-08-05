import Routes from ".";
import DbConnection from "./Config/database";
import express from 'express'
import dotenv from 'dotenv';
import RateLimiter from "./src/middlewares/ratelimiter";
const App:express.Application =express()
App.use(express.json())
dotenv.config()
DbConnection()
App.use(RateLimiter)
Routes(App)
App.listen(process.env.PORT,()=>{
    console.log(`Server started on port ${process.env.PORT}`);
})
