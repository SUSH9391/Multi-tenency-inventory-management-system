import express from "express";
const app = express();

app.use(express.json());

app.get("/api/health",(_req, res) => {
    res.json({
        status: "success",
        message: "Multi-Tenancy API is running",
    });
});

app.listen(3000, "0.0.0.0",() => {
    console.log("API is runing on port 3000")
})