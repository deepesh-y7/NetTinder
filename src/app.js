const express = require('express')
const connectDb = require('./config/database')
const User = require('./models/user')

const app = express()

app.use(express.json());                // <--- ADD THIS
app.use(express.urlencoded({ extended: true })); // <--- ADD THISs

app.get("/user", async (req, res)=>{
    const userEmail = req.body.email
    const users = await User.findOne({email:userEmail})

    try{
        if(users.length === 0){
            res.status(404).send("user not found")
        }
        else{            
            res.send(users)
        }
    }
    catch (err){
        res.status(400).send("something went wrong")
    }
})

app.delete("/user/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).send("User not found");

        res.send("User deleted successfully");
    } catch (error) {
        res.status(500).send("Something went wrong");
    }
});


app.patch('/user', async (req, res)=>{
    const userAge = req.body.age;
    const data = req.body;

    try{
        const user = await User.findByIdAndUpdate({age:userAge },data)
        
        res.send("User updated successfully");
    }catch (err) {
        console.log(err);
        res.status(400).send("Something went wrong");
    }
})



app.post("/feed" , async (req, res)=>{
    const userAge = req.body.age
    const users1 = await User.find({age: userAge}).populate("email")

    try{
        if(users1.length === 0){
            res.status(404).send("user Not Found")
        }
        else{
            res.send(users1)
        }
    }
    catch (err){
        res.status(400).send("Something went wrong")
    }
})



app.post('/signup', async (req, res) => {
    try {
        if (Array.isArray(req.body)) {
            // If multiple users
            const users = await User.insertMany(req.body);
            return res.send("Multiple users added successfully");
        } else {
            // If single user
            const user = new User(req.body);
            await user.save();
            return res.send("Single user added successfully");
        }
    } catch (err) {
        res.status(400).send("Error saving users: " + err.message);
    }
});



connectDb()
.then(()=>{
    console.log('Database Connected Sucessfully')
    
app.listen(3333,()=>{
    console.log("server started on port 3333")
})
})
.catch(err=>{
    console.error("Database fail to connect")
})
