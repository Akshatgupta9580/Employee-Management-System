import Department from "../models/Department.js";
import Employee from "../models/employee.js";
import Leave from "../models/leave.js";

const getSummary = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const totalDepartments = await Department.countDocuments();
    const totalSalaries = await Employee.aggregate([
      { $group: { _id: null, totalSalary: { $sum: "$salary" }}},
    ]);

    const employeeAppliedforLeaves = await Leave.distinct("employeeId");

    const leaveStatus = await Leave.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 }}},
    ]);

    const leaveSummary = {
        appliedFor: employeeAppliedforLeaves.length,
        pending: leaveStatus.find(status => status._id === "Pending")?.count || 0,
        approved: leaveStatus.find(status => status._id === "Approved")?.count || 0,
        rejected: leaveStatus.find(status => status._id === "Rejected")?.count || 0,
    }


    return res.status(200).json({
      success: true,
      summary: {
        totalEmployees,
        totalDepartments,
        totalSalary: totalSalaries[0]?.totalSalary || 0,
        leaveSummary,
      },
    });
  } catch (error) {
    console.error("Error fetching summary:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export { getSummary };
