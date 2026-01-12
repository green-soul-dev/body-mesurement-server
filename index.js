const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/bodyMeasurements");

const MeasurementSchema = new mongoose.Schema({
  neck: String,
  chest: String,
  arm: String,
  waist: String,
  belly: String,
  hips: String,
  thigh: String,
});

const Measurement = mongoose.model("Measurement", MeasurementSchema);

app.post("/api/measurements", async (req, res) => {
  try {
    const data = new Measurement(req.body);
    await data.save();
    res.status(201).json({ message: "Saved successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
