const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
    },

    fileName: String,

    fileUrl: String,

    fileType: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Document", documentSchema);
