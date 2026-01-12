import Employee from "../models/Employee.js"

const getAllEmployees = async(req, res) => {
    //res.send('Get all employees')

     try {
        const employee = await Employee.find({})
        //res.status(200).json({ employee})
      // res.status(200).json({employees,count:employee.length})
      res.status(200).json({ employees: employee, count: employee.length })
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }

}

const getEmployee = async (req, res) => {
     // res.send('Get a single employee')
 try {
    let {id:employeeId} = req.params
        const employee = await Employee.findOne({_id: employeeId})
        if(!employee){

            return res.status(404).json({msg:`No employee with ID ${employeeId}found.`})
        }
        res.status(200).json({ employee})
       
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }

  
}

const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body)
        res.status(201).json({ employee })
     //   res.status(201).json({ msg:'Employee added successfully' })
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

const updateEmployee = async(req, res) => {
   // res.send('Update an existing employee')
try {
    let {id:employeeId} = req.params
        const employee = await Employee.findOneAndUpdate({_id: employeeId},req.body,{
            new:true,
            runValdiators:true
        })
        if(!employee){

            return res.status(404).json({msg:`No employee with ID ${employeeId}found.`})
        }
        res.status(200).json({ msg:'Successfully updated employee'})
       
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }








}

const deleteEmployee = async (req, res) => {
   // res.send('Delete an employee')

   try {
    let {id:employeeId} = req.params
        const employee = await Employee.findOneAndDelete({_id: employeeId})
        if(!employee){

            return res.status(404).json({msg:`No employee with ID ${employeeId}found.`})
        }
        res.status(200).json({ msg:'Employee successfully Deleted'})
       
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }

}

export {
    getAllEmployees,
    getEmployee,
    createEmployee,
    updateEmployee,
    deleteEmployee
}