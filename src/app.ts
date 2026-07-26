import express, { type Application, type Request, type Response } from "express"
import { usersRoute } from "./modules/users/users.route"
import { signupRoute } from "./modules/SignUp/signup.route"
const app: Application = express()

app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req: Request, res: Response) => {
    // res.send('Express Serversss')
    res.status(200).json({
        "message": "Arman's Server",
        "author": "Arman Hossain"
    })
    console.log(req.body);
})

app.use('/api/auth', signupRoute);







export default app;
