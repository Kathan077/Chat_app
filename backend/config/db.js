const mongoose=require("mongoose")
const connectDB =async()=>{
    try {
        await mongoose.connect("mongodb+srv://kathanpatel099_db_user:kathanapate12@cluster0.r70sqps.mongodb.net/chat_app"
);

        console.log("kkk db")
        
    } catch (error) {
        console.log("err:")
    }
}
module.exports = connectDB;