const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static("public"));
app.use(express.static("views"));


// CREATE
app.post("/students", (req, res) => {
    const { name, email, course } = req.body;

    const sql = "INSERT INTO students1 (name, email, course) VALUES (?, ?, ?)";

    db.query(sql, [name, email, course], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.send("Student Added Successfully");
    });
});


// READ
app.get("/students", (req, res) => {

    db.query("SELECT * FROM students1", (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json(result);
    });

});


// UPDATE
app.put("/students/:id", (req, res) => {

    const id = req.params.id;
    const { name, email, course } = req.body;

    const sql = "UPDATE students1 SET name=?, email=?, course=? WHERE id=?";

    db.query(sql, [name, email, course, id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.send("Student Updated Successfully");
    });

});


// DELETE
app.delete("/students/:id", (req, res) => {

    const id = req.params.id;

    db.query("DELETE FROM students1 WHERE id=?", [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.send("Student Deleted Successfully");
    });

});


app.listen(3000, () => {
    console.log("Server Running at http://localhost:3000");
});