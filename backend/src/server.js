const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
// const todoRoutes = require("./routes/todoRoutes"); // Giả định bạn đã tạo file route

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// Định nghĩa Route đơn giản
const router = express.Router();
const ctrl = require("./controllers/todoController");
router.get("/", ctrl.getTodos);
router.post("/", ctrl.createTodo);
router.put("/:id", ctrl.updateTodo);
router.delete("/:id", ctrl.deleteTodo);

app.use("/api/todos", router);
app.use("/", (req, res) => res.redirect("/api/todos"));

app.listen(5000, () => console.log("🚀 BE Server running on port 5000"));
