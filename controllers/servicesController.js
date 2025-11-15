const Service = require("../models/Service");

exports.getAll = async (req, res) => {
  const services = await Service.find();
  res.json(services);
};
