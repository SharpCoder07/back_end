import express, { Application } from "express";
import routes from "./routes";

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(routes);

app.listen(port, () => {
    console.log(`[server]: Server is running at https://localhost:${port}`);
});
