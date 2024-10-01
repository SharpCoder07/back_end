import express, { Application } from "express";
import routes from "./routes";
import cors from 'cors';

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(routes);

app.listen(port, () => {
    console.log(`[server]: Server is running at https://localhost:${port}`);
});