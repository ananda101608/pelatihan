const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Andi", class: "XI RPL 1", major: "Software Engineering" },
    { id: 2, name: "Budi", class: "XI RPL 2", major: "Software Engineering" }
];

app.get("/", (req, res) => {
    res.json({ message: "Student Management API", status: "running" });
});

app.get("/students", (req, res) => {
    res.json({ success: true, data: students });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
