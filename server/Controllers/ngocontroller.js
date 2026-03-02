const Ngo = require('../Models/ngomodel')
const authSchema = require('../Models/authmodel')

module.exports.addNgo = async (req, res) => {
  try {
    const {
        name, 
        registrationNumber, 
        address, 
        contactEmail, 
        contactPhone, 
        description, 
        website,
    } = req.body;
       const authId = req.userId;

        if(!authId) {
            return res.status(203).json({message: "user id not found"})
        }

        const newNgo = new Ngo({
            authId,
            name,
            registrationNumber,
            address,
            contactEmail,
            contactPhone,
            description,
            website,
        })

        await newNgo.save();

        const user = await authSchema.findById( authId )
        user.profile = newNgo._id
        user.save();
        
        return res.status(203).json({message: "Ngo fetched sucessfully", success: true, Ngo: newNgo})
  } catch (error) {
    console.log("error", error.message)
  }
}

module.exports.getAllNgo = async (req, res) => {
    try {
        const authId = req.userId;

        const ngo = await Ngo.findOne({ authId }).populate("authId")

        if(!ngo) {
            return res.status(500).json({message: "Ngo not found"})
        }

        return res.status(203).json({message: "get Ngo sucessfully", success: true, ngo: ngo})
    } catch (error) {
        console.log("error", error.message)
    }
}