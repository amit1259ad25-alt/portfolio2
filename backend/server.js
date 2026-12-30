require("dotenv").config();
const { app, upload } = require("./src/app");
const connectDB = require("./src/db/db.js");
const postModel = require("./src/model/postModel.js");
const imageModel = require("./src/model/imageModel.js");
const UploadFile = require("./src/services/storage.service.js");
const jwt = require("jsonwebtoken");


app.listen(3000, (req, res) => {
  // Starting the server
  console.log("Server created successfully !");
});

connectDB(); // calling the function to connect to the database sucessfully ! .

app.post("/images", upload.single("image" /*fielName*/), async (req, res) => {
  const result = await UploadFile(req.file);
  const imageData = {
    img_url: result.url,
    fileId: result.url,
    filePath: result.filePath,
    caption: req.body.caption,
  };
  await imageModel.create(imageData);
  res.status(200).json({
    message: "file uploaded successfully ",
  });
});

app.post("/post", async (req, res) => {
    try{
        const result = req.body;
  const data = {
    email: result.email,
    message: result.message,
  };
  await postModel.create(data);

  res.status(201).json({
    message: "post created sucessfully! ",
    post: data,
  });
    }
    catch(error) {
      console.error("server error", error)
      // for the duplication error
      if (error.code ===11000) {
        return res.status(200).json( { error: "  This email is already registered."})
      }
    }
 
});

app.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== process.env.ADMIN_EMAIL) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const isMatch = (process.env.ADMIN_PASSWORD !== password);
    if (isMatch) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

        // 3. Create JWT token for the authorized admin
    const token = jwt.sign(
      { email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );



    res.status(200).json({ message: "Admin login successful", token,});
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/post", async (req, res) => {
  const data = await postModel.find();
  res.status(200).json({
    message: "here are the posts",
    posts: data,
  });
});

app.get("/update-existing", async (req, res) => {
  const result = await postModel.updateMany(
    { section: { $exists: False } }, // Targets only documents with a 'section' field
    { $set: { section: "F" } },
  );
  res.json(result);
});

app.get("/post/:id", async (req, res) => {
  const user = await postModel.findOne({ _id: req.params.id });
  res.status(200).json({
    message: "user fetch successfully! ",
    user: user,
  });
});

app.patch("/post/:id", async (req, res) => {
  const data = req.body;
  const update = await postModel.findByIdAndUpdate(req.params.id, data, {
    returnDocument: "after",
  }); // { new: true } is now deprecated and replaced with { returnDocument: "after" } .
  res.status(200).json({
    message: "done",
  });
});


// Middleware to verify JWT token
const verifyAdmin = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid or expired token." });
  }
};

// Protected route to delete a post
app.delete("/post/:id", verifyAdmin, async (req, res) => {
  try {
    await postModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete post" });
  }
});
