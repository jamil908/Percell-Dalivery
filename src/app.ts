// import express, { Application, Request, Response } from "express";
// import cors from "cors";
// import router from "./routes";
// import NotFound from "./middlewares/notFound";
// import { globalError } from "./middlewares/globalError";

// export const app: Application = express();

// app.use(cors({
// origin: ["http://localhost:4000", "http://localhost:4001","https://percell-delivery-client.vercel.app"],
//   credentials: true,
// }));
// app.use(express.json());

// // test route
// app.get("/", (req: Request, res: Response) => {
//   res.send("Parcel Delivery API is running 🚀");
// });

// // main routes
// app.use("/api/v1", router);

// // 404
// app.use(NotFound);

// // global error
// app.use(globalError);
import express, { Application, Request, Response } from "express";
import cors from "cors";
import router from "./routes";
import NotFound from "./middlewares/notFound";
import { globalError } from "./middlewares/globalError";

export const app: Application = express();

const allowedOrigins = [
  "http://localhost:4000",
  "http://localhost:4001",
  "https://percell-delivery-client.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Parcel Delivery API is running 🚀");
});

app.use("/api/v1", router);

app.use(NotFound);

app.use(globalError);