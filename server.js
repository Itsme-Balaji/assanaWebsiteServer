const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");   //  import path
require("dotenv").config({ quiet: true });

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Serve uploads folder as static
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const landPagedata = require("./controllers/landingPagecontroller");
app.use("/landPage", landPagedata);

// Banner Component route
const bannerComponentData = require("./controllers/bannerComponentController");
app.use("/bannerComponent", bannerComponentData);

// WhyAssana Component route
const whyAssanaComponentData = require("./controllers/whyAssanaComponentController");
app.use("/whyassanaComponent", whyAssanaComponentData);

// Services Component route
const servicesComponentData = require("./controllers/servicesComponentController");
app.use("/servicesComponent", servicesComponentData);

// Aked Questions Component route
const askedQuestionsComponentData = require("./controllers/askedQuestionsComponentController");
app.use("/askedQuestionsComponent", askedQuestionsComponentData);

// Patient Feedbacks Component route
const patientFeedbacksComponentData = require("./controllers/patientFeedbacksComponentController");
app.use("/patientFeedbackComponent", patientFeedbacksComponentData);

// Get Started Component route
const getStartedComponentData = require("./controllers/getStartedComponentController");
app.use("/getStartedComponent", getStartedComponentData);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected successfully"))
  .catch(err => console.error("Connection error:", err));

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
