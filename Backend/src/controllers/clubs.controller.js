var { Club } = require('../models')


const list = async (req, res)=>{ 
    //console.log("list:");    
    result = await Club.findAll()       
    res.json({status:200,items:result});    
      
} 


module.exports = { list }
