const express = require("express");
const cors = require("cors");
require("dotenv").config();
const todoRoutes = require("./routes/todoRoute");

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

app.use("/api/todos" , todoRoutes);

app.listen(PORT,() => {
    console.log(`Server is running on http://localhost:${PORT}`);
})