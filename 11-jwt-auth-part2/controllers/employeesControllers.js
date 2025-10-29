const data = {
  employees: require('../model/employees.json'),
  setEmployees(data) {
    if (!Array.isArray(data)) {
      throw new Error('setEmployees expects an array')
    }
    this.employees = data
  }
};

const getAllEmployees = (req, res) => {
  res.json(data.employees);
}

const createNewEmployee = (req, res) => {
  const newEmployee = {
    id: data.employees[data.employees.length - 1].id + 1 || 1, 
    firstname: req.body.firstname, 
    lastname: req.body.lastname, 
  }
  if (!newEmployee.firstname || !newEmployee.lastname) {
    return res.status(400).json({ 'message': 'First and last name are required' });
  }

  data.setEmployees([...data.employees, newEmployee]);

  res.status(201).json(data.employees);
}

const updateEmployee = (req, res) => {
  // Incorrect way to handle requests (const id)
    // Problems: might be string, not send or undefined 
  // const id = req.body.id; 

  const employee = data.employees.find(employee => employee.id === parseInt(req.body.id)); 
  if (!employee) res.status(404).json({ error: `Employee ${req.body.id} not found`});

  if (req.body.firstname) employee.firstname = req.body.firstname; 
  if (req.body.lastname) employee.lastname = req.body.lastname; 

  const filteredArray = data.employees.filter(empl => empl.id !== parseInt(req.body.id));
  const unsortedArray = [...filteredArray, employee]; 
  data.setEmployees(unsortedArray.sort((a, b) => a.id > b.id ? 1 : a.id < b.id ? -1 : 0));
  res.json(data.employees);
}

const deleteEmployee = (req, res) => {
  const employee = data.employees.find(empl => empl.id === parseInt(req.body.id));
  if (!employee) return res.json({ error: `Employee ${req.body.id} not Found`});

  const filteredArray = data.employees.filter(empl => empl.id !== employee.id);
  data.setEmployees([...filteredArray]);
  res.json(data.employees);
}

const getEmployee = (req, res) => {
  const employee = data.employees.find(empl => empl.id === parseInt(req.body.id)); 
  if (!employee) return res.json({ error: `Employee ${req.body.id} not Found`});

  res.json(employee);
}

module.exports = {
  getAllEmployees, 
  createNewEmployee, 
  updateEmployee, 
  deleteEmployee,
  getEmployee,
}