const express = require("express");
const cors = require("cors");
let db;
const app = express();
app.use(cors());
app.use(express.json());
const connectDB = require("./database/db");

app.get("/jobs", async (req, res) => {

    const jobs = await db.all("SELECT * FROM jobs");

    res.json(jobs);

});

app.post("/jobs", async (req, res) => {

    const { title, company, location } = req.body;

    await db.run(
        `INSERT INTO jobs(title,company,location)
         VALUES(?,?,?)`,
        [title, company, location]
    );

    res.json({
        success: true,
        message: "Job Added"
    });

});

app.delete("/jobs/:id", async (req, res) => {

    const { id } = req.params;

    await db.run(
        `DELETE FROM jobs WHERE id=?`,
        [id]
    );

    res.json({
        success: true,
        message: "Deleted"
    });

});

app.put("/jobs/:id", async (req, res) => {

    const { id } = req.params;
    const { title, company, location } = req.body;

    await db.run(
        `UPDATE jobs
         SET title=?, company=?, location=?
         WHERE id=?`,
        [title, company, location, id]
    );

    res.json({
        success: true,
        message: "Updated"
    });

});

app.get("/jobs/:id", async (req, res) => {

    const { id } = req.params;

    const job = await db.get(
        `SELECT * FROM jobs WHERE id=?`,
        [id]
    );

    res.json(job);

});

app.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;

    try {

        await db.run(

            `INSERT INTO users(name,email,password)

             VALUES(?,?,?)`,

            [name, email, password]

        );

        res.json({

            success: true,

            message: "Signup Successful"

        });

    }

    catch(error){

        res.json({

            success:false,

            message:"User already exists"

        });

    }

});

app.post("/login", async (req,res)=>{

    const { email,password } = req.body;

    const user = await db.get(

        `SELECT * FROM users

         WHERE email=?`,

        [email]

    );

    if(!user){

        return res.json({

            success:false,

            message:"User not found"

        });

    }

    if(user.password !== password){

        return res.json({

            success:false,

            message:"Wrong Password"

        });

    }

    res.json({

        success:true,

        message:"Login Successful"

    });

});

async function startServer(){

    db = await connectDB();

    app.listen(5000, () => {
        console.log("Server Started");
    });

}

startServer();
