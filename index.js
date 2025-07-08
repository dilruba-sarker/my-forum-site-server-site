// // server.js
// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());

// const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

// let postsCollection, usersCollection;

// async function connectDB() {
//   await client.connect();
//   const db = client.db("postDB");
//   postsCollection = db.collection("add-posts");
//   usersCollection = db.collection("users");
// }

// // user save tp db
// // app.post("/users", async (req, res) => {
// //   const user = req.body;

// //   const result = await usersCollection.insertOne(user);
// //   res.send(result);
// // });

// app.post("/users", async (req, res) => {
//   const user = req.body;

//   try {
//     // 1. Check if user already exists
//     const existingUser = await usersCollection.findOne({ email: user.email });
//     if (existingUser) {
//       return res.status(409).json({ success: false, message: "User already exists" });
//     }

//     // 2. Insert if not exists
//     const result = await usersCollection.insertOne(user);
//     res.send({ success: true, insertedId: result.insertedId });
//   } catch (error) {
//     console.error("User insert error:", error);
//     res.status(500).json({ success: false, message: "Failed to save user" });
//   }
// });


// // Create Payment Intent
// app.post("/create-payment-intent", async (req, res) => {
//   const { amount } = req.body;
//   try {
//     const paymentIntent = await stripe.paymentIntents.create({
//       amount,
//       currency: "usd",
//     });
//     res.send({ clientSecret: paymentIntent.client_secret });
//   } catch (err) {
//     console.error(err);
//     res.status(500).send({ error: "Payment Intent creation failed" });
//   }
// });

// // PATCH user to become member
// app.patch("/users/:email", async (req, res) => {
//   const email = req.params.email;
 
//   try {
//     const updateResult = await usersCollection.updateOne(
//       { email },
//       { $set: { role: "member", badge: "Gold" } }
//     );
   
//     if (updateResult.modifiedCount > 0) {
//       res.json({ success: true, message: "Membership updated" });
//     } else {
//       res.status(404).json({ success: false, message: "User not found" });
//     }
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Update failed" });
//   }
// });

// // app.patch("/users/:email", async (req, res) => {
// //   const email = req.params.email.toLowerCase(); // Normalize
// //   console.log("Updating email:", email); // Debug log

// //   const updateResult = await usersCollection.updateOne(
// //     { email },
// //     { $set: { role: "member", badge: "Gold" } }
// //   );

// //   if (updateResult.modifiedCount > 0) {
// //     res.json({ success: true, message: "Membership updated" });
// //   } else {
// //     res.status(404).json({ success: false, message: "User not found" });
// //   }
// // });



// // GET user info
// app.get("/users/:email", async (req, res) => {
//   const email = req.params.email;
//   if (!email) return res.status(400).json({ message: "Email is required" });
//   try {
//     const user = await usersCollection.findOne(
//       { email },
//       { projection: { password: 0 } }
//     );
//     if (!user) return res.status(404).json({ message: "User not found" });
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to get user info" });
//   }
// });

// // POST new post (limit non-members to 5)
// // app.post("/posts", async (req, res) => {
// //   try {
// //     const post = req.body;
// //     const user = await usersCollection.findOne({ email: post.authorEmail });
// //     const isMember = user?.role === "member";

// //     if (!isMember) {
// //       const postCount = await postsCollection.countDocuments({
// //         authorEmail: post.authorEmail,
// //       });

// //       if (postCount >= 5) {
// //         return res.status(403).json({
// //           success: false,
// //           message: "Post limit reached. Become a member to post more.",
// //         });
// //       }
// //     }

// //     const result = await postsCollection.insertOne({
// //       ...post,
// //       tag: post.tag.value,
// //       createdAt: new Date().toISOString(),
// //       upVote: 0,
// //       downVote: 0,
// //     });

// //     res.json({ success: true, insertedId: result.insertedId });
// //   } catch (err) {
// //     console.error("Post creation error:", err);
// //     res.status(500).json({ success: false, message: "Failed to create post" });
// //   }
// // });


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
//       // Remove .value since the tag is already a string
//       tag: post.tag, 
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
// // Count posts by user
// app.get("/posts/count", async (req, res) => {
//   try {
//     const { email } = req.query;
//     if (!email) {
//       return res.status(400).json({ message: "Email is required" });
//     }

//     const count = await postsCollection.countDocuments({ authorEmail: email });
//     res.json({ count });
//   } catch (err) {
//     console.error("Post count error:", err);
//     res.status(500).json({ message: "Failed to get post count" });
//   }
// });


// // my profile
// // Get 3 recent posts of a user
// app.get("/posts/recent", async (req, res) => {
//   const { email, limit = 3 } = req.query;
//   if (!email) {
//     return res.status(400).json({ message: "Email is required" });
//   }

//   try {
//     const posts = await postsCollection
//       .find({ authorEmail: email })
//       .sort({ createdAt: -1 })
//       .limit(parseInt(limit))
//       .toArray();

//     res.json(posts);
//   } catch (error) {
//     console.error("Error fetching recent posts:", error);
//     res.status(500).json({ message: "Failed to fetch posts" });
//   }
// });


// // get all posts
// // GET all posts sorted by newest
// // app.get("/posts", async (req, res) => {
// //   try {
// //     const posts = await postsCollection
// //       .find({})
// //       .sort({ createdAt: -1 })
// //       .toArray();
// //     res.json(posts);
// //   } catch (err) {
// //     console.error("Failed to fetch posts:", err);
// //     res.status(500).json({ message: "Failed to fetch posts" });
// //   }
// // });

// app.get("/posts", async (req, res) => {
//   try {
//     const posts = await postsCollection
//       .find({})
//       .sort({ createdAt: -1 })
//       .toArray();

//     const normalizedPosts = posts.map((post) => ({
//       ...post,
//       _id: post._id.toString(), // convert ObjectId to string
//       upVote: parseInt(post.upVote) || 0,
//       downVote: parseInt(post.downVote) || 0,
//     }));

//     res.json(normalizedPosts);
//   } catch (err) {
//     console.error("Failed to fetch posts:", err);
//     res.status(500).json({ message: "Failed to fetch posts" });
//   }
// });

// // get tags
// app.get("/tags", async (req, res) => {
//   try {
//     const tags = await postsCollection.distinct("tag");
//     res.json(tags);
//   } catch (err) {
//     console.error("Error fetching tags:", err);
//     res.status(500).json({ message: "Failed to fetch tags" });
//   }
// });
// // search by tags

// // Search posts by tag keyword (case-insensitive)
// app.get("/posts/search", async (req, res) => {
//   const keyword = req.query.keyword;
//   if (!keyword) return res.status(400).json({ message: "Keyword is required" });

//   try {
//     const posts = await postsCollection
//       .find({ tag: { $regex: keyword, $options: "i" } })
//       .sort({ createdAt: -1 })
//       .toArray();

//     res.json(posts);
//   } catch (err) {
//     console.error("Search error:", err);
//     res.status(500).json({ message: "Failed to search posts" });
//   }
// });
// // post details


// // app.get("/posts/:id", async (req, res) => {
// //   try {
// //     const postId = req.params.id;
// //     const post = await postsCollection.findOne({ _id: new ObjectId(postId) });

// //     if (!post) return res.status(404).json({ message: "Post not found" });

// //     res.json(post);
// //   } catch (err) {
// //     console.error("Fetch post error:", err);
// //     res.status(500).json({ message: "Failed to fetch post" });
// //   }
// // });

// // Popular posts endpoint
// app.get("/posts/popular", async (req, res) => {
//   try {
//     const popularPosts = await postsCollection.aggregate([
//       {
//         $addFields: {
//           upVoteInt: {
//             $cond: {
//               if: { $isNumber: "$upVote" },
//               then: "$upVote",
//               else: { $toInt: "$upVote.$numberInt" }
//             }
//           },
//           downVoteInt: {
//             $cond: {
//               if: { $isNumber: "$downVote" },
//               then: "$downVote",
//               else: { $toInt: "$downVote.$numberInt" }
//             }
//           }
//         }
//       },
//       {
//         $addFields: {
//           voteDifference: { $subtract: ["$upVoteInt", "$downVoteInt"] }
//         }
//       },
//       {
//         $sort: { voteDifference: -1, createdAt: -1 }
//       },
//       {
//         $project: {
//           _id: { $toString: "$_id" },
//           title: 1,
//           description: 1,
//           tag: 1,
//           authorName: 1,
//           authorEmail: 1,
//           authorImage: 1,
//           createdAt: 1,
//           upVote: "$upVoteInt",
//           downVote: "$downVoteInt",
//           voteDifference: 1
//         }
//       }
//     ]).toArray();

//     res.json(popularPosts);
//   } catch (err) {
//     console.error("Error fetching popular posts:", err);
//     res.status(500).json({ message: "Failed to fetch popular posts" });
//   }
// });

// app.get("/posts/:id", async (req, res) => {
//   const id = req.params.id;

//   // ✅ Validate ObjectId format
//   if (!ObjectId.isValid(id)) {
//     return res.status(400).json({ message: "Invalid post ID format" });
//   }

//   try {
//     const post = await postsCollection.findOne({ _id: new ObjectId(id) });
//     if (!post) {
//       return res.status(404).json({ message: "Post not found" });
//     }
//     res.json(post);
//   } catch (err) {
//     console.error("Fetch post error:", err);
//     res.status(500).json({ message: "Failed to fetch post" });
//   }
// });

// // vote



// // PATCH /posts/upvote/:id


// // PATCH /posts/downvote/:id
// // Voting endpoints
// app.patch("/posts/upvote/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     if (!ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid post ID format" });
//     }

//     const result = await postsCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $inc: { upVote: 1 } }
//     );

//     if (result.modifiedCount === 0) {
//       return res.status(404).json({ message: "Post not found" });
//     }

//     const updatedPost = await postsCollection.findOne({ _id: new ObjectId(id) });
    
//     // Convert BSON numbers to regular numbers
//     const response = {
//       success: true,
//       upVote: typeof updatedPost.upVote === 'object' 
//         ? parseInt(updatedPost.upVote.$numberInt) 
//         : updatedPost.upVote,
//       downVote: typeof updatedPost.downVote === 'object' 
//         ? parseInt(updatedPost.downVote.$numberInt) 
//         : updatedPost.downVote
//     };
    
//     res.json(response);
//   } catch (err) {
//     console.error("Upvote error:", err);
//     res.status(500).json({ message: "Failed to upvote post" });
//   }
// });

// app.patch("/posts/downvote/:id", async (req, res) => {
//   try {
//     const id = req.params.id;
//     if (!ObjectId.isValid(id)) {
//       return res.status(400).json({ message: "Invalid post ID format" });
//     }

//     const result = await postsCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $inc: { downVote: 1 } }
//     );

//     if (result.modifiedCount === 0) {
//       return res.status(404).json({ message: "Post not found" });
//     }

//     const updatedPost = await postsCollection.findOne({ _id: new ObjectId(id) });
    
//     // Convert BSON numbers to regular numbers
//     const response = {
//       success: true,
//       upVote: typeof updatedPost.upVote === 'object' 
//         ? parseInt(updatedPost.upVote.$numberInt) 
//         : updatedPost.upVote,
//       downVote: typeof updatedPost.downVote === 'object' 
//         ? parseInt(updatedPost.downVote.$numberInt) 
//         : updatedPost.downVote
//     };
    
//     res.json(response);
//   } catch (err) {
//     console.error("Downvote error:", err);
//     res.status(500).json({ message: "Failed to downvote post" });
//   }
// });



// // mongodb aggrigate for find pupulariety
// // GET posts sorted by popularity (upVote - downVote)



// async function startServer() {
//   try {
//     await connectDB();
//     app.listen(port, () =>
//       console.log(`Server running on http://localhost:${port}`)
//     );
//   } catch (err) {
//     console.error("Failed to start server:", err);
//     process.exit(1);
//   }
// }

// startServer();
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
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

// User registration
app.post("/users", async (req, res) => {
  const user = req.body;

  try {
    const existingUser = await usersCollection.findOne({ email: user.email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already exists" });
    }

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

// GET all posts sorted by newest
app.get("/posts", async (req, res) => {
  try {
    const posts = await postsCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const normalizedPosts = posts.map((post) => ({
      ...post,
      _id: post._id.toString(),
      upVote: parseInt(post.upVote) || 0,
      downVote: parseInt(post.downVote) || 0,
    }));

    res.json(normalizedPosts);
  } catch (err) {
    console.error("Failed to fetch posts:", err);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

// Get tags
app.get("/tags", async (req, res) => {
  try {
    const tags = await postsCollection.distinct("tag");
    res.json(tags);
  } catch (err) {
    console.error("Error fetching tags:", err);
    res.status(500).json({ message: "Failed to fetch tags" });
  }
});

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

// Popular posts endpoint - MUST BE BEFORE /posts/:id
app.get("/posts/popular", async (req, res) => {
  try {
    const popularPosts = await postsCollection.aggregate([
      {
        $addFields: {
          upVoteInt: {
            $cond: [
              { $isNumber: "$upVote" },
              "$upVote",
              { $toInt: "$upVote" }
            ]
          },
          downVoteInt: {
            $cond: [
              { $isNumber: "$downVote" },
              "$downVote",
              { $toInt: "$downVote" }
            ]
          }
        }
      },
      {
        $addFields: {
          voteDifference: { $subtract: ["$upVoteInt", "$downVoteInt"] }
        }
      },
      {
        $sort: { voteDifference: -1, createdAt: -1 }
      },
      {
        $project: {
          _id: { $toString: "$_id" },
          title: 1,
          description: 1,
          tag: 1,
          authorName: 1,
          authorEmail: 1,
          authorImage: 1,
          createdAt: 1,
          upVote: "$upVoteInt",
          downVote: "$downVoteInt",
          voteDifference: 1
        }
      }
    ]).toArray();

    res.json(popularPosts);
  } catch (err) {
    console.error("Error fetching popular posts:", err);
    res.status(500).json({ message: "Failed to fetch popular posts" });
  }
});


// Get single post by ID - must be last since it uses dynamic :id route
app.get("/posts/:id", async (req, res) => {
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid post ID format" });
  }

  try {
    const post = await postsCollection.findOne({ _id: new ObjectId(id) });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (err) {
    console.error("Fetch post error:", err);
    res.status(500).json({ message: "Failed to fetch post" });
  }
});

// PATCH /posts/upvote/:id
app.patch("/posts/upvote/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID format" });
    }

    const result = await postsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $inc: { upVote: 1 } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    const updatedPost = await postsCollection.findOne({ _id: new ObjectId(id) });

    const response = {
      success: true,
      upVote: typeof updatedPost.upVote === "object"
        ? parseInt(updatedPost.upVote.$numberInt)
        : updatedPost.upVote,
      downVote: typeof updatedPost.downVote === "object"
        ? parseInt(updatedPost.downVote.$numberInt)
        : updatedPost.downVote,
    };

    res.json(response);
  } catch (err) {
    console.error("Upvote error:", err);
    res.status(500).json({ message: "Failed to upvote post" });
  }
});

// PATCH /posts/downvote/:id
app.patch("/posts/downvote/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid post ID format" });
    }

    const result = await postsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $inc: { downVote: 1 } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    const updatedPost = await postsCollection.findOne({ _id: new ObjectId(id) });

    const response = {
      success: true,
      upVote: typeof updatedPost.upVote === "object"
        ? parseInt(updatedPost.upVote.$numberInt)
        : updatedPost.upVote,
      downVote: typeof updatedPost.downVote === "object"
        ? parseInt(updatedPost.downVote.$numberInt)
        : updatedPost.downVote,
    };

    res.json(response);
  } catch (err) {
    console.error("Downvote error:", err);
    res.status(500).json({ message: "Failed to downvote post" });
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
