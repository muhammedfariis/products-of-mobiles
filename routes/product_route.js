import express from "express"
import {
 getproduct,
 creatproduct,
 updateProduct,
 patchProduct,
 deleteProduct

} from "../controllers/product_controller.js"

const router = express.Router()

router.get("/" , getproduct)
router.post("/", creatproduct)
router.put("/" , updateProduct)
router.patch("/" , patchProduct)
router.delete("/" , deleteProduct)


export default router