require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("./models/Service");

const services = [
  { title:"Home Cleaning", price:799, icon:"🧹", color:"#f97316" },
  { title:"AC Repair", price:999, icon:"❄️", color:"#06b6d4" },
  { title:"Electrician", price:399, icon:"💡", color:"#f59e0b" }
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await Service.deleteMany({});
  await Service.insertMany(services);
  console.log("Services seeded");
  process.exit();
})();
