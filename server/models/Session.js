const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
    },

    sessionDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Completed", "Missed", "Cancelled"],
      default: "Completed",
    },

    progress: {
      type: String,
      required: true,
    },

    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Session", sessionSchema);