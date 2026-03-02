const Food = require("../Models/foodmodel");


module.exports.getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    return res.status(200).json({message: "Foods fetched successfully",success: true,foods,});
  } catch (error) {
    console.error("Error fetching foods:", error.message);
  }
};


module.exports.getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food not found", success: false });
    }

    return res.status(200).json({message: "Food fetched successfully",success: true,food,});
  } catch (error) {
    console.error("Error fetching food:", error.message);
  }
};


module.exports.addFood = async (req, res) => {
  try {
    const userId = req.userId
    console.log(userId)
    const { name, price, category, desc, image, available } = req.body;

    if (!name || !price || !category || !desc || !image) {
      return res.status(400).json({ message: "Name, price, and category are required" });
    }

    const newFood = new Food({

      name,
      price,
      category,
      desc,
      image,
      available,
      restaurant: userId,
      createdBy:userId,
    });

    await newFood.save();

    return res.status(201).json({message: "Food added successfully",success: true,food: newFood,});
  } catch (error) {
    console.error("Error adding food:", error.message);
  }
};


module.exports.updateFood = async (req, res) => {
  try {
    const { name, price, category, desc, image, available } = req.body;

    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      { name, price, category, desc, image, available },
      { new: true }
    );

    if (!updatedFood) {
      return res.status(404).json({ message: "Food not found", success: false });
    }

    return res.status(200).json({message: "Food updated successfully",success: true,food: updatedFood,});
  } catch (error) {
    console.error("Error updating food:", error.message);
  }
};


module.exports.deleteFood = async (req, res) => {
  try {
    const deletedFood = await Food.findByIdAndDelete(req.params.id);

    if (!deletedFood) {
      return res.status(404).json({ message: "Food not found", success: false });
    }

    return res.status(200).json({ message: "Food deleted successfully",success: true,});
  } catch (error) {
    console.error("Error deleting food:", error.message);
  }
};

module.exports.getThisFood = async (req, res) => {
  try {
    

    const food = await Food.findById(req.params.id);


    if(!food) {
      return res.status(203).json({message: "Food not found"})
    }
     return res.status(203).json({message: "Food fetched sucessfully", food})
  } catch (error) {
    console.log("error fetching food",error.message)
  }
}




