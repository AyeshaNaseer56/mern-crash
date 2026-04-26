import express from "express";
import { createProduct, deletedProduct, getProduct, updatedProduct } from "../controllers/product.controller.js";


const router = express.Router();


router.get("/", getProduct); // this was created to get the response


router.post("/", createProduct);

router.put("/:id",updatedProduct );

router.delete("/:id",deletedProduct );

export default router;
