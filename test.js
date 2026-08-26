// const mongoose = require("mongoose");

// mongoose
//   .connect("mongodb://127.0.0.1:27017/attendence-db", {
//     serverSelectionTimeoutMS: 1000,
//   })
//   .then(async () => {
//       console.log("Database Connected");
//       await createUser({ name: 'hamim', email: 'hamim@example.com' })
//       await createUser({ name: 'salsabil', email: 'salsabil@example.com' })
//       mongoose.connection.close()
//   })
//   .catch((e) => {
//     console.log(e);
//   });


// const UserSchema = new mongoose.Schema({
//     name: String,
//     email: String
// })

// const User = mongoose.model('User', UserSchema)


// async function createUser(data) {
//     const user = new User({ ...data })
//     await user.save()
//     return user
// }