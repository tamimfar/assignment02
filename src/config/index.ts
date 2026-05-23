import dotenv from "dotenv"
import path from 'path';


dotenv.config({ path: path.join(process.cwd(), '.env') });


const config = {
    db_string: process.env.DB_URL,
    PORT: process.env.PORT,
    token_secret: process.env.JWT_SECRET,
    refreshtoken: process.env.JWT_REFRESHTOKEN
}

export default config