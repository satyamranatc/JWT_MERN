import Router from "express"

import authMiddleware from "../middlewares/authMiddleware.js"

let router = Router();

router.get("/pay",authMiddleware,(req,res)=>{
    res.json({
        message:"Payment successful"
    })
})

export default router