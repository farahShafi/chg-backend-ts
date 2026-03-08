import dotenv from "dotenv"
import app from "./app"
import { AppDataSource } from "./data-source"

dotenv.config()

const PORT = process.env.PORT || 3000




AppDataSource.initialize()
    .then(() => {
        console.log('DB connected')
        app.listen(PORT, () => {
            console.log(`server running ${PORT}`)
        })
    }).catch ((error) => console.log(error))