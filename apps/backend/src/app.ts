import "dotenv/config";
import express from "express";
import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";
import employeeRoutes from "./routes/employeeRoutes";
import organizationRoutes from "./routes/organizationRoutes";

const app = express();

app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (origin && origin !== "http://localhost:5173") {
        res.status(403).json({
            message: "Origin not allowed."
        });
        return;
    }

    next();
});

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(clerkMiddleware({
    authorizedParties: ["http://localhost:5173"]
}));

app.use("/api", (req, res, next) => {
    if (req.method === "POST" && !getAuth(req).userId) {
        res.status(401).json({
            message: "Please sign in first."
        });
        return;
    }

    next();
});

app.get("/", (_req, res) => {
    res.send("Pixell River Financial Backend is running!");
});

app.use("/api", employeeRoutes);
app.use("/api", organizationRoutes);

export default app;