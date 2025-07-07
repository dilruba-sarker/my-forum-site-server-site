require("dotenv").config();
// const admin = require("firebase-admin");
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const express = require("express");
const cors = require("cors");
const { MongoClient,  ServerApiVersion } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;
// const serviceAccount = require("./zap-shifit-token.json");

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

// const verifyToken = async (req, res, next) => {
//             const authHeader = req.headers.authorization;
//             if (!authHeader) {
//                 return res.status(401).send({ message: 'unauthorized access' })
//             }
//             const token = authHeader.split(' ')[1];
//             if (!token) {
//                 return res.status(401).send({ message: 'unauthorized access' })
//             }

//             // verify the token
//             // try {
//                 const decoded = await admin.auth().verifyIdToken(token);
//                 req.decoded = decoded;
//                 next();
//             // }
//             // catch (error) {
//             //   console.log(error)
//             //     return res.status(403).send({ message: 'forbidden access' })
//             // }
//         }

// 🔐 Verify admin
// const verifyAdmin = async (req, res, next) => {
//   try {
//     const email = req.user?.email;
//     const user = await usersCollection.findOne({ email });
//     if (!user || user.role !== "admin") {
//       return res.status(403).json({ message: "Forbidden: Admin access only" });
//     }
//     next();
//   } catch (err) {
//     console.error("❌ Admin verification error:", err);
//     res.status(500).json({ message: "Admin verification failed" });
//   }
// };
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

let postsCollection ,usersCollection; // ✅ declare at top level

async function connectDB() {
  await client.connect();
  const db = client.db("postDB");
postsCollection = db.collection("add-posts");
  usersCollection = db.collection("users");

}



// add post
// app.post("/posts", async (req, res) => {
//   const post = req.body;
//   const result = await postCollection.insertOne(post);
//   res.send(result);
// });
// Routes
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

app.post("/posts", async (req, res) => {
  try {
    const post = req.body;
    
    // Check user's role first
    const user = await usersCollection.findOne({ email: post.authorEmail });
    const isMember = user?.role === "member";
    
    // If not a member, check post count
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
      tag: post.tag.value, // Convert from Select component format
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



















app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


// 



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
