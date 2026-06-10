const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },

    requestType: {
      type: String,

      enum: ["Original Degree", "Tempo", "Transcript", "Certificate"],
    },

    reason: {
      type: String,
    },

    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
      },
    ],

    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
    },

    status: {
      type: String,

      enum: [
        "Pending",
        "Under Review",
        "Approved",
        "Rejected",
        "Printed",
        "Completed",
      ],

      default: "Pending",
    },

    registrarComment: {
      type: String,
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Application", applicationSchema);
