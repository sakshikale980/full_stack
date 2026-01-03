require("dotenv").config();   // 1️⃣ MUST BE FIRST

const app = require("./app"); // 2️⃣ load express app
const connectMongo = require("./src/config/mango"); // 3️⃣ mongo
require("./src/config/mysql"); // 4️⃣ mysql (IMPORTANT)

connectMongo(); 

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
});
