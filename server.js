const express = require("express");
const app = express();


app.use(express.json());


const appRoutes = require("./routes/appRoutes");
app.use("/api", appRoutes);


const notFound = require("./middleware/notFound");
app.use(notFound);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
