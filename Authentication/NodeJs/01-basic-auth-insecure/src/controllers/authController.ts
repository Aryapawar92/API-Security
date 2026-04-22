import { Request,Response } from "express";
import { users } from "../data/users";

interface LoginBody {
    username: string;
    password: string;
}

const login = (req:Request,res:Response) => {
    const { username, password } = req.body as LoginBody;

    const user = users.find(u => u.username === username && u.password === password);

    if(!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    return res.status(200).json({ message: 'Login successful',user: { id: user.id, username: user.username } });
}

export { login }