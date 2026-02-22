const express =  require('express')
const router = express.Router()
const Post = require("../models/post")
const auth = require("../middleware/authMiddleware");
router.post('/post',auth,async(req,res)=>
{
 const {title,content} = req.body
  const post = await Post.create({
    ...req.body,
    user: req.user.id
  });
  if (post)
    res.json(post)

})
router.get('/:id',auth,async(req,res)=>
{
  const user = await Post.findById(req.params.id,req.body)
  if (user)
    res.json(user)
  else
    res.json("not found")
})
router.put('/:id',auth,async(req,res)=>
{
  const user = await Post.findByIdAndUpdate(req.params.id, req.body)
  res.json(user)
})
router.delete('/:id',auth,async(req,res)=>
{
  const user = await Post.findByIdAndDelete(req.params.id,req.body)
  if (!user)
    res.json("deleted sucessfully")
  res.json("something went wrong")
})
module.exports = router