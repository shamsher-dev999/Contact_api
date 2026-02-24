import { Contact } from "../Models/Contact.js";

export const newContact = async (req,res) =>{

    const {name, email, phone, type} = req.body;

    if(name == '' || email == '' || phone == '' || type =='')
        return res.json({message:"All fields are required.."});

    const savedContact = await Contact.create({
        name,
        email,
        phone,
        type,
        user:req.user
    });

    res.json({message:"information saved successfully..",savedContact,success: true});
} ;


//get all contacts 
export const getContact = async (req ,res)=>{
    const userContact = await Contact.find();

    if(!userContact)
        return res.json({message:"no contact exists", success:false});

    res.json({message:"All information fatched..",userContact, success:true})
}


// get one contact by id
export const getContactById = async(req,res)=>{
    const id = req.params.id;

    const userId = await Contact.findById(id);
    if(!userId)
        return res.json({message:"user is not found..", success:false});

    res.json({messsage:"user founded successfully..",userId,success:true})
};


// update contact 
export const updateContactById = async(req,res)=>{
    const {name, email, phone , type}=req.body;
    const id = req.params.id;

    const updateContact = await Contact.findByIdAndUpdate(id,{name,email,phone, type},{new:true});

    if(!updateContact) return res.json({message:"contact not fount", success:false});

    res.json({message:"contact updated successfully..", updateContact, success:true})
}

//delete contact
export const deleteContactById =async(req,res)=>{
    const id = req.params.id;

    const deleteContact = await Contact.findByIdAndDelete(id);
    if(!deleteContact) return res.json({message:"contact not founded", success:false});

    res.json({message:"contact deleted successsfully", success:true})
}


// get one contact by userid
export const getContactUserById = async(req,res)=>{
    const id = req.params.id;

    const userId = await Contact.find({user:id});
    if(!userId)
        return res.json({message:"user is not found..", success:false});

    res.json({messsage:"specific user founded successfully..",userId,success:true})
};