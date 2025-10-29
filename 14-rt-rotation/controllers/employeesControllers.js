const Employee = require('../model/Employee');

const getAllEmployees = async (req, res) => {
  const employees = await Employee.find(); // returns all employees
  if (!employees) return res.status(204).json({ 'message': 'No employees found' }); // No Content
  res.json(employees);
}

const createNewEmployee = async (req, res) => {
  if (!req?.body?.firstname || !req?.body?.lastname) {
    return res.status(400).json({ 'message': 'First and last name are required' });
  }
  
  try {
    const result = await Employee.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
    }); 

    res.status(201).json(result);
  } catch (err) {
    console.log(err);
  }
  // const { firstname, lastname } = req.body;

  // if (!firstname || !lastname) {
  //   return res.status(400).json({ 'message': 'First and last name are required' });
  // }
  // await Employee.create({ firstname, lastname });

  // const employees = await Employee.find();

  // res.status(201).json(employees);
}

const updateEmployee = async (req, res) => {
  // Incorrect way to handle requests (const id)
  // Problems: might be string, not send or undefined 
  // const id = req.body.id; 

  if (!req.body.id) {
    return res.status(400).json({ 'message': 'ID parameter is required' });
  }

  const employee = await Employee.findById(id).exec(); // _id: req.body.id 
  if (!employee) return res.status(204).json({ error: `Employee ${req.body.id} not found` });

  if (req.body.firstname) employee.firstname = req.body.firstname;
  if (req.body.lastname) employee.lastname = req.body.lastname;

  const result = await employee.save();

  res.json(result);
}

const deleteEmployee = async (req, res) => {
  if (!req.body.id) return res.status(400).json({ 'message': 'ID parameter is required' });

  const employee = await Employee.findOne({ _id: req.body.id }).exec();
  if (!employee) return res.json({ error: `Employee ${req.body.id} not Found` });

  const result = await employee.deleteOne({ _id: req.body.id}); // don't need .exec() with deleteOne
  res.status(204).json(result);
}

const getEmployee = async (req, res) => {
  if (!req.params.id) {
    return res.status(400).json({ 'message': 'ID parameter is required' });
  }
  const id = req.params.id;
  const employee = await Employee.findById(id).exec(); // id comes from params
  if (!employee) return res.json({ error: `Employee ${req.body.id} not Found` });

  res.json(employee);
}

module.exports = {
  getAllEmployees,
  createNewEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployee,
}