const express = require('express');
const mongoose = require('mongoose');
const orderRoutes = require("./routes/orderRoutes")
const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const reviewRoutes = require("./routes/reviewRoutes")
const roleRoutes = require("./routes/roleRoutes")
require('dotenv').config()

const app = express();

app.use(express.json())

app.use("/api", userRoutes)
app.use("/api/role", roleRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/products", productRoutes)
app.use("/api/reviews", reviewRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongodb connected"))
  .catch((error) => console.log("error", error))

app.get('/',(req, res)=>{
  res.send("Server connnected")
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Data base connected on ${PORT} port`)
})


























// const obj = {
//   A: "12",
//   B: 23,
//   C: {
//     P: 23,
//     O: {
//       L: 56
//     },
//     Q: [1, 2]
//   }
// };

// const flattenObject = (obj) => {
//   const result = {};

//   const helper = (currentObj, parentKey = "") => {
//     console.log('parentKey', parentKey)
//     for (let key in currentObj) {
//       const value = currentObj[key];
//       console.log("value", value)
//       const newKey = parentKey ? `${parentKey}.${key}` : key;
//       console.log("newKey", newKey)

//       if (typeof value === "object" && value !== null) {
//         helper(value, newKey);
//       } else {
//         result[newKey] = value;
//       }
//     }
//   };

//   helper(obj);
//   return result;
// };

// console.log(flattenObject(obj));
