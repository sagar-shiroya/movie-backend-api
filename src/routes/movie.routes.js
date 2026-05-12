import express from 'express'

const router = express.Router();

router.get("/hello", (req,res)=>{
    return res.json("hello from movie routes!");
});

export default router;