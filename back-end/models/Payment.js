const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },

    amount: Number,

    transactionId: String,

    paymentMethod: String,

    status: {
      type: String,

      enum: ["Pending", "Paid", "Failed"],

      default: "Pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Payment", paymentSchema);
