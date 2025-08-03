import path from "path";
import Employee from "../models/employee.js";
import Leave from "../models/leave.js";

const addLeave = async (req, res) => {
  try {
    const { userId, leaveType, startDate, endDate, reason } = req.body;

    const employee = await Employee.findOne({ userId });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate,
      endDate,
      reason,
    });

    await newLeave.save();
    return res.status(200).json({ success: true});

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: "Leave add server error: " + error.message });
  }
};

const getLeave = async (req, res) => {
  try {
    const { id } = req.params;

    // Try to find by employeeId (admin case)
    let leaves = await Leave.find({ employeeId: id });

    // If no leaves found, maybe id is userId (employee case)
    if (!leaves || leaves.length === 0) {
      const employee = await Employee.findOne({ userId: id });
      if (!employee) {
        return res.status(404).json({ success: false, error: "Employee not found" });
      }

      leaves = await Leave.find({ employeeId: employee._id });
    }

    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("🔥 Error in getLeave:", error);
    return res.status(500).json({ success: false, error: "Error fetching leaves: " + error.message });
  }
};



const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate({
        path: 'employeeId',
        populate: [
          { path: 'department', select: 'dep_name' },
          { path: 'userId',  select: 'name' }
        ]
      });

    console.log("Leaves fetched:", leaves.length); // Important debug

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    console.error("🔥 Error in getLeaves:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

const getLeaveDetail = async (req, res) => {
 try {
    const { id } = req.params; 
    const leave = await Leave.findById({_id: id})
      .populate({
        path: 'employeeId',
        populate: [
          { path: 'department', select: 'dep_name' },
          { path: 'userId',  select: 'name, profileImage' }
        ]
      });


    res.status(200).json({ success: true, leave });
  } catch (error) {
    console.error("🔥 Error in getLeaves:", error);
    res.status(500).json({ success: false, error: error.message });
  }
}

const updateLeave = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const leave = await Leave.findByIdAndUpdate({_id: id}, { status: req.body.status });
    if (!leave) {
      return res.status(404).json({ success: false, error: "Leave not found" });
    }
    return res.status(200).json({ success: true});
  } catch (error) {
    console.error("🔥 Error in updateLeave:", error);
    return res.status(500).json({ success: false, error: "Error updating leave: " + error.message });
  }
}


export { addLeave, getLeave, getLeaves, getLeaveDetail,updateLeave};
