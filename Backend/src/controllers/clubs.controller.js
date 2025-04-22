var { Club } = require('../models');
const { clubService } = require('../services');


const list = async (req, res)=>{ 
    //console.log("list:");    
    result = await Club.findAll()       
    res.json({status:200,items:result});    
      
} 

const CreateClub = async (req,res) => {
    try {
        const userAuth = req.auth;

        const club = req.body
        
        const newClub = await clubService.createClub(userAuth, club);

        return res.status(201).json({ message: "Club create successfull", data: newClub });

    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const getClub = async (req,res) => {
    try {
        const userId = req.auth.userid;
        const club = await clubService.getOneClub(userId);

        return res.status(200).json({ message: "Club", data: club });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const updateClub = async (req, res) => {
    try {
        const userId = req.auth.userid;
        const clubUpdate = req.body;
        const club = await clubService.updateClub(userId, clubUpdate);

        return res.status(201).json({ message: "Update club", data: club });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const deleteClub = async (req,res) => {
    try {
        const userId = req.auth.userid;
        await clubService.deleteClub(userId);

        return res.status(200).json({ status: 200, message: "Delete club" });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

module.exports = { list, CreateClub, getClub, updateClub, deleteClub }
