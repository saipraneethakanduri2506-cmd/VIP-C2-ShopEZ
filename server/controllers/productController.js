import Product from "../models/Product.js";
// Add Product
export const addProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      sizes,
      category,
      brand,
      price,
      discount,
      stock,
      isPremiumEligible,
    } = req.body;
    // MAIN IMAGE
    const mainImg = req.files?.mainImg?.[0]
      ? `/uploads/${req.files.mainImg[0].filename}`
      : "";

    // CAROUSEL IMAGES
    const carousel = req.files?.carousel
      ? req.files.carousel.map(
          (file) => `/uploads/${file.filename}`
        )
      : [];
      const parsedSizes = sizes
  ? JSON.parse(sizes)
  : [];
    //  Validation
    if (!title || !description || !mainImg || !category || !price || stock === undefined) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }
    const product = await Product.create({
      title,
      description,
      mainImg,
      carousel,
      sizes : parsedSizes,
      category,
      brand,
      price,
      discount,
      stock,
      isPremiumEligible,
    });
    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get All Products
export const getAllProducts = async (req, res) => {
  try {
    console.log("REQ QUERY:", req.query);
    const {
      category,
      brand,
      minPrice,
      maxPrice,
      keyword,
      page = 1 , 
      limit = 10,
      sort,
    } = req.query;
    let filter = {};
    //  Search
    if (keyword && keyword.trim()) {
      const safeKeyword=keyword.trim();
      filter.title = { $regex: keyword, $options: "i" };
    }
    //  Category
    if (category) { filter.category = 
      category.toLowerCase().trim();
  };
    //  Brand
    if (brand) {
      filter.brand = brand
  };
    //  Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    //  Pagination calculation
    const skip = (Number(page) - 1) * Number(limit);
    //  Sorting logic
    let sortOption = {};
    if (sort === "price_low") sortOption.price = 1;
    if (sort === "price_high") sortOption.price = -1;
    if (sort === "newest") sortOption.createdAt = -1;
    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));
    //  total count for frontend pagination UI
    const totalProducts = await Product.countDocuments(filter);
    res.status(200).json({
      totalProducts,
      currentPage: Number(page),
      totalPages: Math.ceil(totalProducts / limit),
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get Product By Id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true, 
      }
    );
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(
      req.params.id
    );
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};