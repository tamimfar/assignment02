import { pool } from '../../db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import config from './../../config/index';
import type { userPayload } from './auth.interface';




// create user
const insertUsers = (payload: userPayload) => {
    console.log("payload signup  from auth service", payload)
    const { name, email, password, role } = payload;
    const passwordHash = bcrypt.hashSync(password, 10);
    let result;
    if (role) {
        result = pool.query(`INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`, [name, email, passwordHash, role]);
    } else {

        result = pool.query(`INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *`, [name, email, passwordHash]);
    }
    return result
}
const loginUser = async (payload: { email: string, password: string }) => {
    console.log("payload login from auth service", payload)
    const { email, password } = payload;
    const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
    const user = result.rows[0];
    if (!user) {
        throw new Error('User not found');
    }
    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid password');
    }
    const JwtPayload = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    }

    const token = jwt.sign(JwtPayload, config.token_secret as string, { expiresIn: '1h' });


    return {
        user,
        token
    }

}




const authService = {
    insertUsers,
    loginUser
}

export default authService