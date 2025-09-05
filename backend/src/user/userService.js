const userModel = require('./userModel');

// Get all users
module.exports.getDataFromDBService = async () => {
    try {
        const result = await userModel.find({});
        return result;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
};

// Create a new user
module.exports.createUserDBService = async (userDetails) => {
    try {
        const userModelData = new userModel({
            name: userDetails.name,
            address: userDetails.address,
            phone: userDetails.phone
        });

        await userModelData.save();
        return true;
    } catch (error) {
        console.error("Error creating user:", error);
        return false;
    }
};

// Update user by ID
module.exports.updateUserDBService = async (id, userDetails) => {
    try {
        const result = await userModel.findByIdAndUpdate(id, userDetails, { new: true });
        return result;
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

// Delete user by ID
module.exports.removeUserDBService = async (id) => {
    try {
        const result = await userModel.findByIdAndDelete(id);
        return result;
    } catch (error) {
        console.error("Error deleting user:", error);
        throw error;
    }
};
