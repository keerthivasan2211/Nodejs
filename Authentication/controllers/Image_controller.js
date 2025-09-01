const image=require("../Models/image_model")
const {uploadimage}= require("../helpers/image_helper")
const fs= require("fs")
const cloudinary=require("../config/cloudinary")

const imaagecontroller=async(req,res)=>{
    try{
        if(!req.file){
            return res.status(500).json({
                message:"File path is required"
            })
        }
        const {url,publicId}=await uploadimage(req.file.path)

        
        const newimage= new image({
            url,
            publicId,
            publishedby:req.userinfo.userid
        })

        await newimage.save()

        fs.unlinkSync(req.file.path)

        return res.status(200).send({message:"DAta Stored"})

      

    }
    catch(err){
        return res.status(500).json({
                message:"Internal Server Error,Image conteroller",Error:err

    })
}}


const getimage = async (req, res) => {
    try {
        console.log(req.userinfo)
        const userid = req.userinfo.userid;
        console.log(userid)

        // Get page and limit from query params, or use default values
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Find paginated images
        const findimage = await image
            .find({ publishedby: userid })
            .sort({ createdAt: -1 }) // Optional: newest first
            .skip(skip)
            .limit(limit);

        // Count total images for this user
        const totalImages = await image.countDocuments({ publishedby: userid });

        console.log(totalImages)

        if (findimage.length === 0) {
            return res.status(404).json({ message: "No images found for this user." });
        }

        return res.status(200).json({
            message: "Images fetched successfully",
            currentPage: page,
            totalPages: Math.ceil(totalImages / limit),
            totalImages,
            data: findimage,
        });

    } catch (e) {
      
        return res.status(500).json({ message: "Internal server error while fetching images" });
    }
};


const delteimage = async (req, res) => {
    try {
        const passedid = req.params.id;
        const userid = req.userinfo.userid;

        const findimage = await image.findById(passedid);

       


        if (!findimage || findimage.length === 0) {
            return res.status(404).json({ message: "Image not found with the provided ID" });
        }

        const imageuser = findimage.publishedby;


        if (imageuser.toString() !== userid.toString()) {
            return res.status(400).json({ message: "Users are different!!!" });
        }

        const imageid = findimage.publicId;

        await cloudinary.uploader.destroy(imageid);

        await image.findByIdAndDelete(passedid);

        return res.status(200).json({ message: "Image is deleted" });

    } catch (e) {
    
        return res.status(400).json({ message: "Error in fetching images",error:e });
    }
};



module.exports={imaagecontroller,getimage,delteimage}