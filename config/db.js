import mongoose  from "mongoose";

const connectDB = async ()=>{

  mongoose.connect(
    process.env.MONGO_URL
  )
  .then((succeed)=>{
    console.log("mongoDB" ,succeed);
    
  })
  .catch((err)=>{
     console.log("errorfromMongoDB",err);
     
  })

}

export default connectDB