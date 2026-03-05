import express from "express"
import 'dotenv/config'
import cors from 'cors'
import connectDB from "./DataBase/db.js"
import userRouter from './Routes/userRoute.js'

const app = express()

const corsOptions = {
    origin: [
        'https://real-life-mern-authentication-system-frontend-fm7phdt8b.vercel.app',
        'https://real-life-mern-authentication-system-frontend.vercel.app',
        'http://localhost:5173'
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}

app.use(cors(corsOptions));

// ✅ Fixed — '*' → '/{*splat}' for Express v5 compatibility
app.options('/{*splat}', cors(corsOptions));

app.use(express.json());

app.use('/api/user', userRouter);

const PORT = process.env.PORT

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is listening on port ${PORT}`)
    })
});