import Product from "../models/product.js"


// get all product 

export const getproduct = async (req , res)=>{
 try{
  const product = await Product.find()
  if(product){
    return res.status(200).json({message : " all product loaded" , product})
  }
 
 }catch(err){
  return res.status(500).json({error : "internal server error" , err})
 }

}

// creat a product 


export const creatproduct = async (req , res)=>{
  try{
    const {brand , modelnumber, color , price } = req.body
    if(!brand || !modelnumber || !color || !price){
        return res.status(400).json({messege : "input field must required a string or number"})
    }  
    
    const product = await Product.create({
      brand,
      modelnumber,
      color,
      price
     
    })

   await product.save()

   if(product){
    return res.status(200).json({message : "product created succeed" , product})
   }

  }catch(err){
    return res.status(500).json({error : "internal server error" , err})
  }

}


// update all product 


export const updateProduct = async (req ,res)=>{

    try{
      const {modelnumber, brand , color , price} = req.body

     const update = await Product.findOneAndUpdate(
     req.params.id, 
     req.body,
     {new : true}
    )
     if(!update){
      return res.status(400).json({messege : "updation failed"})
     }
    res.status(200).json({messege : "product update complete" , update})
    }catch(err){
   return res.status(500).json({error : "internal server error " , err})
    }
}


// partial or patch updates 

export const patchProduct = async (req, res)=>{

  try{
      const {modelnumber, brand , color , price} = req.body
     
      const patch = await Product.findOneAndUpdate(
        req.params.id,
        req.body,
        {new : true}
      )
      if(!patch){
      return res.status(400).json({messege : "patch failed"})
     }
    res.status(200).json({messege : "product patch update completed" , patch})

  }catch(err){
 return res.status(500).json({message : "internal server error" , err})
  }

}


//  delete all product 

export const deleteProduct  = async (req , res)=>{
 try{
  const remove = await Product.findOneAndDelete(
    req.body ,
    req.params.id
  )
  
  if(remove){
    return res.status(200).json({messege : "deleted this product",remove })
  }
 }catch(err){
 return res.status(500).json({error : "internal server error" , err})
 }

}