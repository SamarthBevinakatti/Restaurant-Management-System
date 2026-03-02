const Restaurant = require("../Models/restaurantmodel");
const authSchema = require("../Models/authmodel");

module.exports.AddRestaurant = async (req, res) => {
  try {
    const {
      name,
      ownername,
      contactNumber,
      email,
      address,
      street,
      city,
      state,
      country,
      location,
    } = req.body;
    const authId = req.userId;

    if (!authId) {
      return res.status(203).json({ message: "user id not found" });
    }

    

    const newRestaurant = new Restaurant({
      authId,
      name,
      ownername,
      contactNumber,
      email,
      address,
      street,
      city,
      state,
      country,
      location,
    });

    await newRestaurant.save();

    const user = await authSchema.findById(authId);
    user.profile = newRestaurant._id;
    user.save();

    return res.status(203).json({message: "resturant added sucessfuly",success: true,Restaurant: newRestaurant,});
  } catch (error) {
    console.log("error", error.message);
  }
};

module.exports.GetAllResturant = async (req, res) => {
  try {
    const authId = req.userId;

    const restaurant = await Restaurant.findOne({ authId }).populate("authId")

    if(!Restaurant){
        return res.status(203).json({message: "Restaurant not found"})
    }

    return res.status(203).json({messsge: "get restaurant sucessfully", success: true, restaurant: restaurant})

  } catch (error)
  {
    console.log("error", error.message)
  }
};
