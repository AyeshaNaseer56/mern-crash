import mongoose from "mongoose";
import Product from "../models/product.model.js"

export const getProduct = async (req, res) => {
  try {
    const products = await Product.find({}); // {} means all product in db
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log("error in fetching products:", error.message);
    res.status(500).json({ success: false, message: "server error" });
  }
}

export const createProduct =  async (req, res) => {
  const product = req.body; // user will send this data
  //  creating the logic
  if (!product.name || !product.price || !product.image) {
    // !product.name means if name feild is empty same goes to others(price and image ) if any of them is empty
    return res
      .status(400)
      .json({ success: false, message: "Please provide all feilds" });
  }
  const newProduct = new Product(product); // send the product created in const newProduct and then mongoose check krta // h newProduct ka schema Product se name, price , image
  try {
    await newProduct.save(); // mongoose mn save krta h
    res.status(201).json({ success: true, message: "product created", data: newProduct });
  } catch (error) {
    console.error("Error in create product:", error.message);
    res.status(500).json({ success: false, message: "server error" });
  }
}

export const updatedProduct = async (req, res) => {
  const { id } = req.params;

  const product = req.body;

  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(404).json({success:false, message:"Invalid Product Id"});
  }
  try{
    const updatedProduct= await Product.findByIdAndUpdate(id, product,{new:true});
    res.status(200).json({ success:true,data:updatedProduct})
  }catch(error){
    res.status(500).json({success:false, message:"Server Error"})

  }
}

export const deletedProduct = async (req, res) => {
  const { id } = req.params;
   //req.params URL ke dynamic values nikalne ke liye use hota ha
    if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(404).json({success:false, message:"Invalid Product Id"});
  }
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.log("error in deleting products:", error.message);
    res.status(500).json({ success: false, message: "server error" });
  }
}