import express from "express"
import 'dotenv/config'
import cors from 'cors'
import connectDB from "./DataBase/db.js"
import userRouter from './Routes/userRoute.js'

const app = express()
app.use(express.json());
app.use(cors({
    origin: [
        "https://real-life-mern-authentication-syste-nine.vercel.app",
        "http://localhost:5173"
    ],
    credentials: true
}))

const PORT = process.env.PORT

app.use(express.json())
app.use('/api/user', userRouter)

app.listen(PORT, () => {
    connectDB()
    console.log(`server is listing port ${PORT}`)
})