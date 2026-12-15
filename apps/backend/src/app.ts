import express from "express";
import cors from "cors";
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

app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        allowedHeaders: ["Content-Type"]
    })
);

app.use(express.json());

app.get("/", (_req, res) => {
    res.send("Pixell River Financial Backend is running!");
});

app.use("/api", employeeRoutes);
app.use("/api", organizationRoutes);

export default app;