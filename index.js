// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

let postsCollection, usersCollection;

async function connectDB() {
  await client.connect();
  const db = client.db("postDB");
  postsCollection = db.collection("add-posts");
  usersCollection = db.collection("users");
}

// user save tp db
// app.post("/users", async (req, res) => {
//   const user = req.body;

//   const result = await usersCollection.insertOne(user);
//   res.send(result);
// });

app.post("/users", async (req, res) => {
  const user = req.body;

  try {
    // 1. Check if user already exists
    const existingUser = await usersCollection.findOne({ email: user.email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already exists" });
    }

    // 2. Insert if not exists
    const result = await usersCollection.insertOne(user);
    res.send({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("User insert error:", error);
    res.status(500).json({ success: false, message: "Failed to save user" });
  }
});


// Create Payment Intent
app.post("/create-payment-intent", async (req, res) => {
  const { amount } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
    });
    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Payment Intent creation failed" });
  }
});

// PATCH user to become member
app.patch("/users/:email", async (req, res) => {
  const email = req.params.email;
 
  try {
    const updateResult = await usersCollection.updateOne(
      { email },
      { $set: { role: "member", badge: "Gold" } }
    );
   
    if (updateResult.modifiedCount > 0) {
      res.json({ success: true, message: "Membership updated" });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
});

// app.patch("/users/:email", async (req, res) => {
//   const email = req.params.email.toLowerCase(); // Normalize
//   console.log("Updating email:", email); // Debug log

//   const updateResult = await usersCollection.updateOne(
//     { email },
//     { $set: { role: "member", badge: "Gold" } }
//   );

//   if (updateResult.modifiedCount > 0) {
//     res.json({ success: true, message: "Membership updated" });
//   } else {
//     res.status(404).json({ success: false, message: "User not found" });
//   }
// });



// GET user info
app.get("/users/:email", async (req, res) => {
  const email = req.params.email;
  if (!email) return res.status(400).json({ message: "Email is required" });
  try {
    const user = await usersCollection.findOne(
      { email },
      { projection: { password: 0 } }
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to get user info" });
  }
});

// POST new post (limit non-members to 5)
// app.post("/posts", async (req, res) => {
//   try {
//     const post = req.body;
//     const user = await usersCollection.findOne({ email: post.authorEmail });
//     const isMember = user?.role === "member";

//     if (!isMember) {
//       const postCount = await postsCollection.countDocuments({
//         authorEmail: post.authorEmail,
//       });

//       if (postCount >= 5) {
//         return res.status(403).json({
//           success: false,
//           message: "Post limit reached. Become a member to post more.",
//         });
//       }
//     }

//     const result = await postsCollection.insertOne({
//       ...post,
//       tag: post.tag.value,
//       createdAt: new Date().toISOString(),
//       upVote: 0,
//       downVote: 0,
//     });

//     res.json({ success: true, insertedId: result.insertedId });
//   } catch (err) {
//     console.error("Post creation error:", err);
//     res.status(500).json({ success: false, message: "Failed to create post" });
//   }
// });


app.post("/posts", async (req, res) => {
  try {
    const post = req.body;
    const user = await usersCollection.findOne({ email: post.authorEmail });
    const isMember = user?.role === "member";

    if (!isMember) {
      const postCount = await postsCollection.countDocuments({
        authorEmail: post.authorEmail,
      });

      if (postCount >= 5) {
        return res.status(403).json({
          success: false,
          message: "Post limit reached. Become a member to post more.",
        });
      }
    }

    const result = await postsCollection.insertOne({
      ...post,
      // Remove .value since the tag is already a string
      tag: post.tag, 
      createdAt: new Date().toISOString(),
      upVote: 0,
      downVote: 0,
    });

    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    console.error("Post creation error:", err);
    res.status(500).json({ success: false, message: "Failed to create post" });
  }
});
// Count posts by user
app.get("/posts/count", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const count = await postsCollection.countDocuments({ authorEmail: email });
    res.json({ count });
  } catch (err) {
    console.error("Post count error:", err);
    res.status(500).json({ message: "Failed to get post count" });
  }
});


// my profile
// Get 3 recent posts of a user
app.get("/posts/recent", async (req, res) => {
  const { email, limit = 3 } = req.query;
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const posts = await postsCollection
      .find({ authorEmail: email })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .toArray();

    res.json(posts);
  } catch (error) {
    console.error("Error fetching recent posts:", error);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});


// get all posts
// GET all posts sorted by newest
app.get("/posts", async (req, res) => {
  try {
    const posts = await postsCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    res.json(posts);
  } catch (err) {
    console.error("Failed to fetch posts:", err);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});
// get tags
app.get("/tags", async (req, res) => {
  try {
    const tags = await postsCollection.distinct("tag");
    res.json(tags);
  } catch (err) {
    console.error("Error fetching tags:", err);
    res.status(500).json({ message: "Failed to fetch tags" });
  }
});
// search by tags

// Search posts by tag keyword (case-insensitive)
app.get("/posts/search", async (req, res) => {
  const keyword = req.query.keyword;
  if (!keyword) return res.status(400).json({ message: "Keyword is required" });

  try {
    const posts = await postsCollection
      .find({ tag: { $regex: keyword, $options: "i" } })
      .sort({ createdAt: -1 })
      .toArray();

    res.json(posts);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ message: "Failed to search posts" });
  }
});

async function startServer() {
  try {
    await connectDB();
    app.listen(port, () =>
      console.log(`Server running on http://localhost:${port}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
