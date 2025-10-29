const mongoose = require('mongoose'); 
const Schema = mongoose.Schema;

const employeeSchema = new Schema({ 
  // id will automatically be added
  firstname: {
    type: String, 
    required: true, 
  }, 
  lastname: {
    type: String, 
    required: true, 
  }, 
});

module.exports = mongoose.model('Employee', employeeSchema); // 'Employee' collection in MongoDB in plural form 'employees'