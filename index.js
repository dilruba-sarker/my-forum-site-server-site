
// require("dotenv").config();
// const admin = require("firebase-admin");
// const express = require("express");
// const cors = require("cors");
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);





// // //  const verifyToken = async (req, res, next) => {
// // //   const authHeader = req.headers.authorization;
// // // console.log("ok", authHeader)
// // //   if (!authHeader?.startsWith("Bearer ")) {
// // //     return res.status(401).json({ message: "Unauthorized" });
// // //   }

// // //   const token = authHeader.split(" ")[1];

// // //   try {
// // //     const decoded = await admin.auth().verifyIdToken(token);
// // //     req.user = decoded; // user info like uid, email
// // //     next();
// // //   } catch (error) {
// // //     console.error("Token verification error:", error.message);
// // //     return res.status(403).json({ message: "Forbidden" });
// // //   }
// // // };


// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());





// const decoded = Buffer.from(process.env.FB_SERVICE_KEY, 'base64').toString('utf8')
// const serviceAccount = JSON.parse(decoded);

//  // var serviceAccount = require("./social-forum.json");

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });
// const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

// let postsCollection, usersCollection,commentsCollection,tagsCollection,announCollection;

// async function connectDB() {
//      await client.connect();
//   const db = client.db("postDB");
//   postsCollection = db.collection("add-posts");
//   usersCollection = db.collection("users");
//     commentsCollection = db.collection("comments");
//     tagsCollection = db.collection("tags");
//     announCollection = db.collection("announcements");
// }

// // User registration
// app.post("/users", async (req, res) => {
//   const user = req.body;

//   try {
//     // const existingUser = await usersCollection.findOne({ email: user.email });
//     // if (existingUser) {
//     //   return res.status(409).json({ success: false, message: "User already exists" });
//     // }

//     const result = await usersCollection.insertOne(user);
//     res.send({ success: true, insertedId: result.insertedId });
//   } catch (error) {
//     console.error("User insert error:", error);
//     res.status(500).json({ success: false, message: "Failed to save user" });
//   }
// });
// // announCollection
// app.post("/announcements", async (req, res) => {
  
//   try {
//     const announcement = req.body;
//     announcement.createdAt = new Date().toISOString();
//     const result = await announCollection.insertOne(announcement);
//     res.json({ success: true, insertedId: result.insertedId });
//   } catch (err) {
//     console.error("Add announcement error:", err);
//     res.status(500).json({ success: false, message: "Failed to add announcement" });
//   }
// });

// // tags post

// app.post("/tags", async (req, res) => {
//   try {
//     const { name } = req.body;
//     if (!name) return res.status(400).json({ message: "Tag name is required" });

//     const existing = await tagsCollection.findOne({ name });
//     if (existing) {
//       return res.status(409).json({ message: "Tag already exists" });
//     }

//     const result = await tagsCollection.insertOne({ name });
//     res.status(201).json({ success: true, insertedId: result.insertedId });
//   } catch (err) {
//     console.error("Tag insert error:", err);
//     res.status(500).json({ message: "Failed to add tag" });
//   }
// });

// // get annauncement
// app.get("/announcements", async (req, res) => {
  
//   try {
//     const announcements = await announCollection
  
//       .find({})
//       .sort({ createdAt: -1 })
//       .toArray();
//     res.json(announcements);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to fetch announcements" });
//   }
// });

// // Get all tags
// app.get("/tags", async (req, res) => {
// //  console.log("tag tiken", req.headers)
//   try {
//     const tags = await tagsCollection.find({}).sort({ createdAt: -1 }).toArray();

    
//     res.json(tags);
//   } catch (err) {
//     console.error("Failed to fetch tags:", err);
//     res.status(500).json({ message: "Server error" });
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


// // get all
// app.get("/users/all", async (req, res) => {
//   try {
//     const search = req.query.search;

//     const query = search
//       ? { displayName: { $regex: search, $options: "i" } }
//       : {};

//     const users = await usersCollection
//       .find(query)
//       .project({ password: 0 }) // exclude password if any
//       .toArray();

//     res.json(users);

//   } catch (err) {
//     console.error("Failed to fetch users:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// // GET /admin/stats
// app.get("/admin/stats", async (req, res) => {
//   try {
//     const postCount = await postsCollection.estimatedDocumentCount();
//     const commentCount = await commentsCollection.estimatedDocumentCount();
//     const userCount = await usersCollection.estimatedDocumentCount();

//     res.json({ postCount, commentCount, userCount });
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch admin stats" });
//   }
// });


// // GET all reported comments with necessary info
// app.get("/admin/reported-comments", async (req, res) => {
//   try {
//     const reportedComments = await commentsCollection
//       .find({ reported: true })
//       .sort({ reportedAt: -1 }) // newest reported first
//       .toArray();

//     res.json(reportedComments);
//   } catch (error) {
//     console.error("Failed to fetch reported comments:", error);
//     res.status(500).json({ message: "Failed to get reported comments" });
//   }
// });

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
// // get user role

// // GET /users/role/:email
// app.get("/users/role/:email", async (req, res) => {
//   const email = req.params.email;

//   if (!email) {
//     return res.status(400).json({ success: false, message: "Email is required" });
//   }

//   try {
//     const user = await usersCollection.findOne(
//       { email },
//       { projection: { role: 1, _id: 0 } }
//     );

//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     res.json({ success: true, role: user.role || "user" });
//   } catch (error) {
//     console.error("Error fetching user role:", error);
//     res.status(500).json({ success: false, message: "Failed to fetch user role" });
//   }
// });

// // POST new post (limit non-members to 5)
// app.post("/posts", async (req, res) => {
//   try {
//     const post = req.body;
//     const user = await usersCollection.findOne({ email: post.authorEmail });
//     const isMember = user?.role === "member" || user?.role === 'admin';
//     // if (user.role !== 'member' && user.role !== 'admin' && userPostCount >= 5)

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

// // GET all posts sorted by newest
// // app.get("/posts", async (req, res) => {
// //   try {
// //     const posts = await postsCollection
// //       .find({})
// //       .sort({ createdAt: -1 })
// //       .toArray();

// //     const normalizedPosts = posts.map((post) => ({
// //       ...post,
// //       _id: post._id.toString(),
// //       upVote: parseInt(post.upVote) || 0,
// //       downVote: parseInt(post.downVote) || 0,
// //     }));

// //     res.json(normalizedPosts);
// //   } catch (err) {
// //     console.error("Failed to fetch posts:", err);
// //     res.status(500).json({ message: "Failed to fetch posts" });
// //   }
// // });

// // GET all posts with pagination
// app.get("/posts", async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const skip = (page - 1) * limit;

//     const total = await postsCollection.countDocuments();
//     const posts = await postsCollection
//       .find({})
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit)
//       .toArray();

//     const normalizedPosts = posts.map((post) => ({
//       ...post,
//       _id: post._id.toString(),
//       upVote: parseInt(post.upVote) || 0,
//       downVote: parseInt(post.downVote) || 0,
//     }));

//     res.json({ posts: normalizedPosts, total });
//   } catch (err) {
//     console.error("Failed to fetch posts:", err);
//     res.status(500).json({ message: "Failed to fetch posts" });
//   }
// });

// // get all post
// app.get("/posts/user/:email", async (req, res) => {
//   try {
//     const email = req.params.email;
//     const posts = await postsCollection.find({ authorEmail: email }).toArray();
//     res.send(posts);
//   } catch (err) {
//     res.status(500).send({ error: "Failed to fetch user posts" });
//   }
// });

// // Get tags
// // app.get("/tags", async (req, res) => {
// //   try {
// //     const tags = await postsCollection.distinct("tag");
// //     res.json(tags);
// //   } catch (err) {
// //     console.error("Error fetching tags:", err);
// //     res.status(500).json({ message: "Failed to fetch tags" });
// //   }
// // });

// // Search posts by tag keyword (case-insensitive)
// // app.get("/posts/search", async (req, res) => {
// //   const keyword = req.query.keyword;
// //   if (!keyword) return res.status(400).json({ message: "Keyword is required" });

// //   try {
// //     const posts = await postsCollection
// //       .find({ tag: { $regex: keyword, $options: "i" } })
// //       .sort({ createdAt: -1 })
// //       .toArray();

// //     res.json(posts);
// //   } catch (err) {
// //     console.error("Search error:", err);
// //     res.status(500).json({ message: "Failed to search posts" });
// //   }
// // });
// app.get("/posts/search", async (req, res) => {
//   const keyword = req.query.keyword;
//   const page = parseInt(req.query.page) || 1;
//   const limit = parseInt(req.query.limit) || 5;
//   const skip = (page - 1) * limit;

//   if (!keyword) return res.status(400).json({ message: "Keyword is required" });

//   try {
//     const query = { tag: { $regex: keyword, $options: "i" } };

//     const total = await postsCollection.countDocuments(query);
//     const posts = await postsCollection
//       .find(query)
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit)
//       .toArray();

//     const normalizedPosts = posts.map((post) => ({
//       ...post,
//       _id: post._id.toString(),
//       upVote: parseInt(post.upVote) || 0,
//       downVote: parseInt(post.downVote) || 0,
//     }));

//     res.json({ posts: normalizedPosts, total });
//   } catch (err) {
//     console.error("Search error:", err);
//     res.status(500).json({ message: "Failed to search posts" });
//   }
// });

// // Popular posts endpoint - MUST BE BEFORE /posts/:id
// // app.get("/posts/popular", async (req, res) => {
// //   try {
// //     const popularPosts = await postsCollection.aggregate([
// //       {
// //         $addFields: {
// //           upVoteInt: {
// //             $cond: [
// //               { $isNumber: "$upVote" },
// //               "$upVote",
// //               { $toInt: "$upVote" }
// //             ]
// //           },
// //           downVoteInt: {
// //             $cond: [
// //               { $isNumber: "$downVote" },
// //               "$downVote",
// //               { $toInt: "$downVote" }
// //             ]
// //           }
// //         }
// //       },
// //       {
// //         $addFields: {
// //           voteDifference: { $subtract: ["$upVoteInt", "$downVoteInt"] }
// //         }
// //       },
// //       {
// //         $sort: { voteDifference: -1, createdAt: -1 }
// //       },
// //       {
// //         $project: {
// //           _id: { $toString: "$_id" },
// //           title: 1,
// //           description: 1,
// //           tag: 1,
// //           authorName: 1,
// //           authorEmail: 1,
// //           authorImage: 1,
// //           createdAt: 1,
// //           upVote: "$upVoteInt",
// //           downVote: "$downVoteInt",
// //           voteDifference: 1
// //         }
// //       }
// //     ]).toArray();

// //     res.json(popularPosts);
// //   } catch (err) {
// //     console.error("Error fetching popular posts:", err);
// //     res.status(500).json({ message: "Failed to fetch popular posts" });
// //   }
// // });

// app.get("/posts/popular", async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const skip = (page - 1) * limit;

//     const pipeline = [
//       {
//         $addFields: {
//           upVoteInt: {
//             $cond: [{ $isNumber: "$upVote" }, "$upVote", { $toInt: "$upVote" }]
//           },
//           downVoteInt: {
//             $cond: [{ $isNumber: "$downVote" }, "$downVote", { $toInt: "$downVote" }]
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
//       { $skip: skip },
//       { $limit: limit },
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
//     ];

//     const total = await postsCollection.countDocuments();
//     const popularPosts = await postsCollection.aggregate(pipeline).toArray();

//     res.json({ posts: popularPosts, total });
//   } catch (err) {
//     console.error("Error fetching popular posts:", err);
//     res.status(500).json({ message: "Failed to fetch popular posts" });
//   }
// });

// // Get single post by ID - must be last since it uses dynamic :id route
// app.get("/posts/:id", async (req, res) => {
//   const id = req.params.id;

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

// // PATCH /posts/upvote/:id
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

//     const response = {
//       success: true,
//       upVote: typeof updatedPost.upVote === "object"
//         ? parseInt(updatedPost.upVote.$numberInt)
//         : updatedPost.upVote,
//       downVote: typeof updatedPost.downVote === "object"
//         ? parseInt(updatedPost.downVote.$numberInt)
//         : updatedPost.downVote,
//     };

//     res.json(response);
//   } catch (err) {
//     console.error("Upvote error:", err);
//     res.status(500).json({ message: "Failed to upvote post" });
//   }
// });

// // PATCH /posts/downvote/:id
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

//     const response = {
//       success: true,
//       upVote: typeof updatedPost.upVote === "object"
//         ? parseInt(updatedPost.upVote.$numberInt)
//         : updatedPost.upVote,
//       downVote: typeof updatedPost.downVote === "object"
//         ? parseInt(updatedPost.downVote.$numberInt)
//         : updatedPost.downVote,
//     };

//     res.json(response);
//   } catch (err) {
//     console.error("Downvote error:", err);
//     res.status(500).json({ message: "Failed to downvote post" });
//   }
// });
// // comments

// app.get("/posts/:id/comments", async (req, res) => {
//   const postId = req.params.id;

//   if (!ObjectId.isValid(postId)) {
//     return res.status(400).json({ message: "Invalid post ID" });
//   }

//   try {
//     const comments = await commentsCollection
//       .find({ postId: new ObjectId(postId) })
//       .sort({ createdAt: -1 }) // newest first
//       .toArray();

//     res.json(comments);
//   } catch (error) {
//     console.error("Failed to get comments:", error);
//     res.status(500).json({ message: "Failed to get comments" });
//   }
// });
// app.post("/posts/:id/comments", async (req, res) => {
//   const postId = req.params.id;
//   const { authorEmail, authorName, authorImage, commentText, createdAt } = req.body;

//   if (!ObjectId.isValid(postId)) {
//     return res.status(400).json({ message: "Invalid post ID" });
//   }

//   if (!authorEmail || !authorName || !commentText) {
//     return res.status(400).json({ message: "Missing required fields" });
//   }

//   try {
//     const comment = {
//       postId: new ObjectId(postId),
//       authorEmail,
//       authorName,
//       authorImage: authorImage || "",
//       commentText,
//       createdAt: createdAt || new Date().toISOString(),
//     };

//     const result = await commentsCollection.insertOne(comment);
//     res.status(201).json({ success: true, insertedId: result.insertedId });
//   } catch (error) {
//     console.error("Failed to add comment:", error);
//     res.status(500).json({ message: "Failed to add comment" });
//   }
// });

// // count comments


// // GET /comments/count/:postId
// app.get("/comments/count/:postId", async (req, res) => {
//   const postId = req.params.postId;

//   try {
//     const count = await commentsCollection.countDocuments({
//       postId: new ObjectId(postId),
//     });
  
//     res.json({ count });
//   } catch (error) {
//     res.status(500).json({ error: "Invalid Post ID or Server Error" });
//   }
// });

// // report
// // POST /comments/report
// // POST /comments/:commentId/report
// app.post("/comments/:commentId/report", async (req, res) => {
//   const commentId = req.params.commentId;
//   const { feedback } = req.body;

//   if (!feedback) {
//     return res.status(400).json({ error: "Feedback is required" });
//   }

//   try {
//     const result = await commentsCollection.updateOne(
//       { _id: new ObjectId(commentId) },
//       {
//         $set: {
//           reported: true,
//           feedback,
//           reportedAt: new Date(),
//         },
//       }
//     );

//     if (result.modifiedCount > 0) {
//       res.status(200).json({ message: "Comment reported successfully" });
//     } else {
//       res.status(404).json({ error: "Comment not found" });
//     }
//   } catch (error) {
//     e
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// // get all users to make admin


// app.patch("/users/make-admin/:email", async (req, res) => {
//   const email = req.params.email;
//   try {
//     const result = await usersCollection.updateOne(
//       { email },
//       { $set: { role: "admin" } }
//     );

//     if (result.modifiedCount === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json({ success: true, message: "User promoted to admin" });
//   } catch (err) {
//     res.status(500).json({ message: "Failed to update role" });
//   }
// });

// // PATCH: Accept a report (keep comment, clear report)
// app.patch("/admin/comments/accept/:id", async (req, res) => {
//   const id = req.params.id;
//   try {
//     const result = await commentsCollection.updateOne(
//       { _id: new ObjectId(id) },
//       { $unset: { reported: "", feedback: "", reportedAt: "" } }
//     );
//     res.json({ success: true, modifiedCount: result.modifiedCount });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Accept failed" });
//   }
// });

// // DELETE: Reject a report (remove comment)
// app.delete("/admin/comments/reject/:id", async (req, res) => {
//   const id = req.params.id;
//   try {
//     const result = await commentsCollection.deleteOne({ _id: new ObjectId(id) });
//     res.json({ success: true, deletedCount: result.deletedCount });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Reject failed" });
//   }
// });

// async function startServer() {
//   try {
//      await connectDB();
//     app.listen(port, () =>
//       console.log(`Server running on http://localhost:${port}`)
//     );
//   }
//    catch (err) {
//     console.error("Failed to start server:", err);
//     process.exit(1);
//   }
// }

// startServer();


// ..................................
require("dotenv").config();
const admin = require("firebase-admin");

const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const app = express();
const port = process.env.PORT || 3000;

 app.use(cors());



app.use(express.json());

const decoded = Buffer.from(process.env.FB_SERVICE_KEY, 'base64').toString('utf8')
const serviceAccount = JSON.parse(decoded);

// var serviceAccount = require("./social-forum.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)})

  
// const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = `mongodb+srv://${process.env.USER_DB}:${process.env.USER_PASS}@cluster0.frjb7.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});




      const db = client.db("postDB");
  const postsCollection = db.collection("add-posts");
  const usersCollection = db.collection("users");
   const commentsCollection = db.collection("comments");
   const tagsCollection = db.collection("tags");
  const  announCollection = db.collection("announcements");


// .............

// User registration
app.post("/users", async (req, res) => {
  const user = req.body;

  try {
   

    const result = await usersCollection.insertOne(user);
    res.send({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("User insert error:", error);
    res.status(500).json({ success: false, message: "Failed to save user" });
  }
});
// announCollection
app.post("/announcements", async (req, res) => {
  
  try {
    const announcement = req.body;
    announcement.createdAt = new Date().toISOString();
    const result = await announCollection.insertOne(announcement);
    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    console.error("Add announcement error:", err);
    res.status(500).json({ success: false, message: "Failed to add announcement" });
  }
});

// tags post

app.post("/tags", async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Tag name is required" });

    const existing = await tagsCollection.findOne({ name });
    if (existing) {
      return res.status(409).json({ message: "Tag already exists" });
    }

    const result = await tagsCollection.insertOne({ name });
    res.status(201).json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    console.error("Tag insert error:", err);
    res.status(500).json({ message: "Failed to add tag" });
  }
});

// get annauncement
app.get("/announcements", async (req, res) => {
  
  try {
    const announcements = await announCollection
  
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch announcements" });
  }
});

// Get all tags
app.get("/tags", async (req, res) => {
//  console.log("tag tiken", req.headers)
  try {
    const tags = await tagsCollection.find({}).sort({ createdAt: -1 }).toArray();

    
    res.json(tags);
  } catch (err) {
    console.error("Failed to fetch tags:", err);
    res.status(500).json({ message: "Server error" });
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


// get all
app.get("/users/all", async (req, res) => {
  try {
    const search = req.query.search;

    const query = search
      ? { displayName: { $regex: search, $options: "i" } }
      : {};

    const users = await usersCollection
      .find(query)
      .project({ password: 0 }) // exclude password if any
      .toArray();

    res.json(users);

  } catch (err) {
    console.error("Failed to fetch users:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// GET /admin/stats
app.get("/admin/stats", async (req, res) => {
  try {
    const postCount = await postsCollection.estimatedDocumentCount();
    const commentCount = await commentsCollection.estimatedDocumentCount();
    const userCount = await usersCollection.estimatedDocumentCount();

    res.json({ postCount, commentCount, userCount });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch admin stats" });
  }
});


// GET all reported comments with necessary info
app.get("/admin/reported-comments", async (req, res) => {
  try {
    const reportedComments = await commentsCollection
      .find({ reported: true })
      .sort({ reportedAt: -1 }) // newest reported first
      .toArray();

    res.json(reportedComments);
  } catch (error) {
    console.error("Failed to fetch reported comments:", error);
    res.status(500).json({ message: "Failed to get reported comments" });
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
// get user role

// GET /users/role/:email
app.get("/users/role/:email", async (req, res) => {
  const email = req.params.email;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  try {
    const user = await usersCollection.findOne(
      { email },
      { projection: { role: 1, _id: 0 } }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, role: user.role || "user" });
  } catch (error) {
    console.error("Error fetching user role:", error);
    res.status(500).json({ success: false, message: "Failed to fetch user role" });
  }
});

// POST new post (limit non-members to 5)
app.post("/posts", async (req, res) => {
  try {
    const post = req.body;
    const user = await usersCollection.findOne({ email: post.authorEmail });
    const isMember = user?.role === "member" || user?.role === 'admin';
    // if (user.role !== 'member' && user.role !== 'admin' && userPostCount >= 5)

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



// GET all posts with pagination
app.get("/posts", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const total = await postsCollection.countDocuments();
    const posts = await postsCollection
      .find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    const normalizedPosts = posts.map((post) => ({
      ...post,
      _id: post._id.toString(),
      upVote: parseInt(post.upVote) || 0,
      downVote: parseInt(post.downVote) || 0,
    }));

    res.json({ posts: normalizedPosts, total });
  } catch (err) {
    console.error("Failed to fetch posts:", err);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

// get all post
app.get("/posts/user/:email", async (req, res) => {
  try {
    const email = req.params.email;
    const posts = await postsCollection.find({ authorEmail: email }).toArray();
    res.send(posts);
  } catch (err) {
    res.status(500).send({ error: "Failed to fetch user posts" });
  }
});


app.get("/posts/search", async (req, res) => {
  const keyword = req.query.keyword;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  if (!keyword) return res.status(400).json({ message: "Keyword is required" });

  try {
    const query = { tag: { $regex: keyword, $options: "i" } };

    const total = await postsCollection.countDocuments(query);
    const posts = await postsCollection
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    const normalizedPosts = posts.map((post) => ({
      ...post,
      _id: post._id.toString(),
      upVote: parseInt(post.upVote) || 0,
      downVote: parseInt(post.downVote) || 0,
    }));

    res.json({ posts: normalizedPosts, total });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ message: "Failed to search posts" });
  }
});



app.get("/posts/popular", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const pipeline = [
      {
        $addFields: {
          upVoteInt: {
            $cond: [{ $isNumber: "$upVote" }, "$upVote", { $toInt: "$upVote" }]
          },
          downVoteInt: {
            $cond: [{ $isNumber: "$downVote" }, "$downVote", { $toInt: "$downVote" }]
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
      { $skip: skip },
      { $limit: limit },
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
    ];

    const total = await postsCollection.countDocuments();
    const popularPosts = await postsCollection.aggregate(pipeline).toArray();

    res.json({ posts: popularPosts, total });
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
// comments

app.get("/posts/:id/comments", async (req, res) => {
  const postId = req.params.id;

  if (!ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }

  try {
    const comments = await commentsCollection
      .find({ postId: new ObjectId(postId) })
      .sort({ createdAt: -1 }) // newest first
      .toArray();

    res.json(comments);
  } catch (error) {
    console.error("Failed to get comments:", error);
    res.status(500).json({ message: "Failed to get comments" });
  }
});
app.post("/posts/:id/comments", async (req, res) => {
  const postId = req.params.id;
  const { authorEmail, authorName, authorImage, commentText, createdAt } = req.body;

  if (!ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }

  if (!authorEmail || !authorName || !commentText) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const comment = {
      postId: new ObjectId(postId),
      authorEmail,
      authorName,
      authorImage: authorImage || "",
      commentText,
      createdAt: createdAt || new Date().toISOString(),
    };

    const result = await commentsCollection.insertOne(comment);
    res.status(201).json({ success: true, insertedId: result.insertedId });
  } catch (error) {
    console.error("Failed to add comment:", error);
    res.status(500).json({ message: "Failed to add comment" });
  }
});

// count comments


// GET /comments/count/:postId
app.get("/comments/count/:postId", async (req, res) => {
  const postId = req.params.postId;

  try {
    const count = await commentsCollection.countDocuments({
      postId: new ObjectId(postId),
    });
  
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: "Invalid Post ID or Server Error" });
  }
});

// report
// POST /comments/report
// POST /comments/:commentId/report
app.post("/comments/:commentId/report", async (req, res) => {
  const commentId = req.params.commentId;
  const { feedback } = req.body;

  if (!feedback) {
    return res.status(400).json({ error: "Feedback is required" });
  }

  try {
    const result = await commentsCollection.updateOne(
      { _id: new ObjectId(commentId) },
      {
        $set: {
          reported: true,
          feedback,
          reportedAt: new Date(),
        },
      }
    );

    if (result.modifiedCount > 0) {
      res.status(200).json({ message: "Comment reported successfully" });
    } else {
      res.status(404).json({ error: "Comment not found" });
    }
  } catch (error) {
    e
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// get all users to make admin


app.patch("/users/make-admin/:email", async (req, res) => {
  const email = req.params.email;
  try {
    const result = await usersCollection.updateOne(
      { email },
      { $set: { role: "admin" } }
    );

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, message: "User promoted to admin" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update role" });
  }
});

// PATCH: Accept a report (keep comment, clear report)
app.patch("/admin/comments/accept/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const result = await commentsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $unset: { reported: "", feedback: "", reportedAt: "" } }
    );
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ success: false, message: "Accept failed" });
  }
});

// DELETE: Reject a report (remove comment)
app.delete("/admin/comments/reject/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const result = await commentsCollection.deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ success: false, message: "Reject failed" });
  }
});



app.listen(port,()=>{
  console.log("running server")
})
   

