const mongoose = require("mongoose");

const askedQuestionsComponentSchema = new mongoose.Schema(
  {
    componentHeading: String,
    questionHeading: String,
    answerPara: String,


  },
  { timestamps: true }
);

module.exports = mongoose.model("askedQuestionsComponent", askedQuestionsComponentSchema);
