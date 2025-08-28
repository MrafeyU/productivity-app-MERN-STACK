

// // Get all users (except self)
// app.get("/api/users", auth, async (req,res) => {
//   const users = await User.find({ _id: { $ne: req.userId } }).select("-password");
//   res.json(users);
// });

// // Get conversation with a user
// app.get("/api/messages/:userId", auth, async (req,res) => {
//   const messages = await Message.find({
//     $or: [
//       { from: req.userId, to: req.params.userId },
//       { from: req.params.userId, to: req.userId }
//     ]
//   }).sort({ createdAt: 1 });
//   res.json(messages);
// });

// // Send message
// app.post("/api/messages", auth, async (req,res) => {
//   const msg = await Message.create({
//     from: req.userId,
//     to: req.body.to,
//     content: req.body.content
//   });
//   res.json(msg);
// });
