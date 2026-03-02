const authModel = require("../Models/authmodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!email || !username || !password || !role) {
      console.log("all fields are required");
    }

    const user = await authModel.findOne({ email });

    if (user) {
      return res.status(203).json({ message: "user already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const newUser = await authModel.create({
      username,
      email,
      password: hash,
      role,
    });
    return res
      .status(201)
      .json({
        message: "user created sucessfully",
        success: true,
        user: newUser,
      });
  } catch (error) {
    console.log("error ", error.message);
  }
};

module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      conosle.log("all fields are required");
    }

    const user = await authModel.findOne({ email });

    if (!user) {
      return res.status(203).json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(203).json({ message: "password don not match " });
    }

    const token = await jwt.sign({ userId: user._id }, process.env.JWT_TOKEN, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "Lax", 
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res
      .status(201)
      .json({ message: "user login sucessfully", success: true, user: user });
  } catch (error) {
    console.log(error.message);
  }
};

module.exports.logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res
      .status(200)
      .json({ message: "User logged out successfully", success: true });
  } catch (error) {
    console.log(error.message);
  }
};
