import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // createdAt and updatedAt
    //this will automtically create a timestamp when the product is created or updated
  },
);

const Product = mongoose.model('Product', productSchema);
// we have used Product instead of products coz mongoose will make Product plural and first letter in lower case on its own 
export default Product;