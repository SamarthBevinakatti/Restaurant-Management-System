
const Request = require("../Models/requestmodel");

exports.getRestaurantRequests = async (req, res) => {
  try {
    const requests = await Request.find();

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.getNgoRequests = async (req, res) => {
  try {
    const requests = await Request.find();

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    await Request.findByIdAndUpdate(req.params.id, { status });

    res.status(200).json({
      success: true,
      message: "Status updated",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};
