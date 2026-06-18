import Address from "../models/Address.js";
// ADD ADDRESS
export const addAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    const address = await Address.create({
      userId,
      ...req.body,
    });
    res.status(201).json({
      message: "Address added successfully",
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// GET MY ADDRESSES
export const getMyAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      userId: req.user.id,
    }).sort({ isDefault: -1 });
    res.status(200).json(addresses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// UPDATE ADDRESS
export const updateAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      req.body,
      { new: true }
    );
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }
    res.status(200).json({
      message: "Address updated successfully",
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// DELETE ADDRESS
export const deleteAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }
    res.status(200).json({
      message: "Address deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// SET DEFAULT ADDRESS
export const setDefaultAddress = async (req, res) => {
  try {
    const userId = req.user.id;
    await Address.updateMany(
      { userId,_id: { $ne: req.params.id } },
      { isDefault: false }
    );
    const address = await Address.findOneAndUpdate(
      {
        _id: req.params.id,
        userId,
      },
      {
        isDefault: true,
      },
      {
        new: true,
      }
    );
    if (!address) {
      return res.status(404).json({
        message: "Address not found",
      });
    }
    res.status(200).json({
      message: "Default address updated",
      address,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};