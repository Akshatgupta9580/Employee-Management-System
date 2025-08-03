import Employee from "../models/employee.js";
import Salary from "../models/salary.js";

// Add Salary
const addSalary = async (req, res) => {
  try {
    const {
      employeeId,
      basicSalary,
      allowances = 0,
      deductions = 0,
      payDate,
    } = req.body;

    // Input validation
    if (!employeeId || !basicSalary || !payDate) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    // Calculate net salary
    const totalSalary =
      Number(basicSalary) + Number(allowances) - Number(deductions);

    // Create and save new salary entry
    const newSalary = new Salary({
      employeeId,
      basicSalary: Number(basicSalary),
      allowances: Number(allowances),
      deductions: Number(deductions),
      netSalary: totalSalary,
      payDate,
    });

    await newSalary.save();

    return res.status(200).json({ success: true, message: "Salary added successfully" });

  } catch (error) {
    console.error("Error adding salary:", error.message);
    return res.status(500).json({ success: false, error: "Server error while adding salary" });
  }
};

// Get Salary History
const getSalary = async (req, res) => {
  try {
    const { id, role } = req.params;
    let salary 
    
    if (role === "admin") {
      salary = await Salary.find({ employeeId: id }).populate("employeeId", "employeeId");
        
    }
    else{
      const employee = await Employee.findOne({ userId: id });
      salary = await Salary.find({ employeeId: employee._id }).populate("employeeId", "employeeId");
      
    }
    return res.status(200).json({ success: true, salary });

  } 
  catch (error) {
    console.error("Error fetching salary:", error.message);
    return res.status(500).json({ success: false, error: "Server error while fetching salary" });
  }
};

export { addSalary, getSalary };
