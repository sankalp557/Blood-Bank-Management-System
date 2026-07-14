console.log("EXPRESS FILE LOADED 999");
console.log(__filename);

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.get("/inventorytest", (req, res) => {
    res.send("Inventory Route Loaded");
});

app.use(express.json());
app.use(cors());
app.get("/hello", (req, res) => {
    res.send("HELLO WORKS");
});

// =====================
// MongoDB Connection
// =====================

mongoose
  .connect("mongodb://127.0.0.1:27017/bloodbank")
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(5000, () => {
      console.log("Server Running on Port 5000");
    });
  })
  .catch((err) => {
    console.log(err);
  });

// =====================
// User Schema
// =====================
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  bloodGroup: String,
  city: String,

  availability: {
      type: String,
      default: "Available"
  }
});

const User = mongoose.model(
  "User",
  UserSchema
);

const BloodSchema = new mongoose.Schema({
    bloodGroup: String,
    units: Number,
    donor: String,
    city: String
});

const Blood = mongoose.model(
    "Blood",
    BloodSchema
);

// =====================
// Blood Schema
// =====================

const RequestSchema = new mongoose.Schema({
    seeker: String,
    bloodGroup: String,
    units: Number,
    city: String,
    status: {
        type: String,
        default: "Pending"
    }
});

const Request = mongoose.model(
    "Request",
    RequestSchema
);

//create request route//
console.log("Request Blood Route Loaded");
app.post("/requestblood", async (req, res) => {
  console.log(req.body);

    try {

        const {
            seeker,
            bloodGroup,
            units,
            city
        } = req.body;

        const request = new Request({
            seeker,
            bloodGroup,
            units,
            city
        });

        await request.save();

        res.json({
            message: "Blood Request Sent"
        });

    } catch (error) {

    console.log("ERROR:", error);

    res.json({
        message: error.message
    });

}

});

//jet middleware for authentication//
const verifyToken = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "No Token"
        });
    }

    try {

        const decoded = jwt.verify(
            token,
            "bloodbanksecret"
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid Token"
        });

    }

};

// =====================
// Register Route
// =====================

app.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      bloodGroup,
      city,
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !role ||
      !bloodGroup ||
      !city
    ) {
      return res.json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      return res.json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      bloodGroup,
      city,
    });

    await user.save();

    res.json({
      message: "Registration Successful",
    });
  } catch (error) {
    console.log(error);

    res.json({
      message: "Something went wrong",
    });
  }
});

// =====================
// Login Route
// =====================

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.json({
        message: "User Not Found",
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.json({
        message: "Wrong Password",
      });
    }

 

const token = jwt.sign(
    {
        id: user._id,
        role: user.role
    },
    "bloodbanksecret",
    {
        expiresIn: "1d"
    }
);

res.json({
    message: "Login Successful",
    id: user._id,
    role: user.role,
    name: user.name,
    token
});

  } catch (error) {
    console.log(error); 


    res.json({
      message: "Something went wrong",
    });
  }
});



// =====================
// Get All Donors
// =====================

app.get("/donors", async (req, res) => {
  try {
    const donors = await User.find({
      role: "donor",
    });

    res.json(donors);
  } catch (error) {
    console.log(error);

    res.json({
      message: "Something went wrong",
    });
  }
});

//donor availability update route//
app.put("/availability/:id", async (req, res) => {

    try {

        const { availability } = req.body;

        await User.findByIdAndUpdate(
            req.params.id,
            {
                availability
            }
        );

        res.json({
            message: "Availability Updated"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Admin Dashboard
// =====================
app.get("/admin", verifyToken, async (req, res) => {

    if (req.user.role !== "admin") {

        return res.status(403).json({
            message: "Access Denied"
        });

    }

    try {

        const totalUsers =
            await User.countDocuments();

        const totalDonors =
            await User.countDocuments({
                role: "donor"
            });

        const totalBlood =
            await Blood.countDocuments();

        const totalRequests =
            await Request.countDocuments();

        const pendingRequests =
            await Request.countDocuments({
                status: "Pending"
            });

        const approvedRequests =
            await Request.countDocuments({
                status: "Approved"
            });

        const rejectedRequests =
            await Request.countDocuments({
                status: "Rejected"
            });

        res.json({
            totalUsers,
            totalDonors,
            totalBlood,
            totalRequests,
            pendingRequests,
            approvedRequests,
            rejectedRequests
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});


//search user by blood group//
console.log("USER BLOOD SEARCH ROUTE REGISTERED"); 
app.get("/users/blood/:group", async (req, res) => {

    try {

        const users = await User.find({
            bloodGroup: req.params.group
        });

        res.json(users);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});


// =====================
// Get All Users
// =====================
app.get("/users", async (req, res) => {

    console.log("USERS ROUTE HIT");

    try {
const users = await User.find();

console.log("TYPE:", typeof users);
console.log("VALUE:", users);

        console.log("FOUND USERS:", users);

        res.json(users);

    } catch (error) {

        console.log("USERS ERROR:", error);

        res.json({
            message: error.message
        });

    }

});
//edit user//
app.get("/user/:id", async (req, res) => {

    try {

        const user = await User.findById(
            req.params.id
        );

        res.json(user);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Get Profile
// =====================

app.get("/profile/:id", async (req, res) => {

    try {

        const user = await User.findById(
            req.params.id
        );

        res.json(user);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Delete User
// =====================

app.put("/user/:id", async (req, res) => {

    try {

        const {
            name,
            email,
            bloodGroup,
            city
        } = req.body;

        await User.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                bloodGroup,
                city
            }
        );

        res.json({
            message: "User Updated Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Add Blood Route
// =====================

app.post("/addblood", async (req, res) => {
  try {
    const {
      bloodGroup,
      units,
      donor,
      city,
    } = req.body;

    const blood = new Blood({
      bloodGroup,
      units,
      donor,
      city,
    });

    await blood.save();

    res.json({
      message: "Blood Added Successfully",
    });
  } catch (error) {
    console.log(error);

    res.json({
      message: "Something went wrong",
    });
  }
});

// =====================
// Search Blood
// =====================

app.get("/search/:group", async (req, res) => {
  try {
    const blood = await Blood.find({
      bloodGroup: req.params.group,
    });

    res.json(blood);
  } catch (error) {
    console.log(error);

    res.json({
      message: "Something went wrong",
    });
  }
});

//get all blood requests route for admin dashboard//


app.get("/requests", async (req, res) => {

    try {

        const requests = await Request.find();

        res.json(requests);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Seeker Request History
// =====================

app.get("/myrequests/:seeker", async (req, res) => {

    try {

        const requests = await Request.find({
            seeker: req.params.seeker
        });

        res.json(requests);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

//approve blood request route for admin dashboard//
app.put("/approve/:id", async (req, res) => {

    try {

        await Request.findByIdAndUpdate(
            req.params.id,
            {
                status: "Approved"
            }
        );

        res.json({
            message: "Request Approved"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

//reject blood request route for admin dashboard//
app.put("/reject/:id", async (req, res) => {

    try {

        await Request.findByIdAndUpdate(
            req.params.id,
            {
                status: "Rejected"
            }
        );

        res.json({
            message: "Request Rejected"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});



// Get Single Blood Record
console.log("GET BLOOD ROUTE REGISTERED");
app.get("/blood/test", (req, res) => {
    res.send("Blood Test Route Works");
});
app.get("/blood/:id", async (req, res) => {

    console.log("GET BLOOD BY ID HIT");

    try {

        const blood = await Blood.findById(
            req.params.id
        );

        res.json(blood);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// backend update route//
app.put("/blood/:id", async (req, res) => {

    try {

        const {
            bloodGroup,
            units,
            donor,
            city
        } = req.body;

        await Blood.findByIdAndUpdate(
            req.params.id,
            {
                bloodGroup,
                units,
                donor,
                city
            }
        );

        res.json({
            message: "Blood Updated Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

//backend delete route for blood record//
app.delete("/blood/:id", async (req, res) => {  
      try {

        await Blood.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Blood Record Deleted"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

//backend route to get all blood records for admin dashboard//
app.get("/blood", async (req, res) => {

    console.log("BLOOD ROUTE HIT");

    try {

        const blood = await Blood.find();

        console.log("BLOOD DATA:", blood);

        res.json(blood);

    } catch (error) {

        console.log("BLOOD ERROR:", error);

        res.json({
            message: error.message
        });

    }

});


// =====================
// Blood Inventory Route
// =====================

app.get("/inventory", async (req, res) => {

    try {

        const blood = await Blood.find();

        const inventory = {};

        blood.forEach((item) => {

            if (!inventory[item.bloodGroup]) {
                inventory[item.bloodGroup] = 0;
            }

            inventory[item.bloodGroup] += item.units;

        });

        res.json(inventory);

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});

// =====================
// Test Route
// =====================

app.get("/check", async (req, res) => {

    const count = await User.countDocuments();

    res.json({
        usersCount: count
    });

});

//delete user route for admin dashboard//

app.delete("/user/:id", async (req, res) => {

    try {

        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "User Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            message: "Something went wrong"
        });

    }

});