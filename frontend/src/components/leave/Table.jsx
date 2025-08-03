import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'react-data-table-component';
import { columns, LeaveButtons } from '../../utils/LeaveHelper'; 

const Table = () => {
  const [leaves, setLeaves] = useState([]); 
  const [filteredLeaves, setfilteredLeaves] = useState([]); 

  const fetchLeaves = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/leave', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.data.success) {
        let sno = 1;
        const data = response.data.leaves.map((leave) => ({
          _id: leave._id,
          sno: sno++,
          employeeId: leave.employeeId.employeeId,
          name: leave.employeeId.userId.name,
          leaveType: leave.leaveType,
          department: leave.employeeId.department.dep_name,
          days:
            Math.ceil(
              (new Date(leave.endDate) - new Date(leave.startDate)) / (1000 * 60 * 60 * 24)
            ) + 1,
          status: leave.status,
          action: <LeaveButtons Id={leave._id} />, 
        }));

        setLeaves(data);
        setfilteredLeaves(data);
      }
    } catch (error) {
      console.error("Error fetching leaves:", error);
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const filterByInput = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = leaves.filter((leave) =>
      leave.employeeId.toLowerCase().includes(searchTerm)
    );
    setfilteredLeaves(filtered);
  };

  const filterByStatus = (status) => {
    const filtered = leaves.filter((leave) => leave.status === status);
    setfilteredLeaves(filtered);
  };

  return (
    <div className="p-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold">Manage Leaves</h3>
      </div>

      <div className="flex justify-between items-center my-4">
        <input
          type="text"
          placeholder="Search By Emp Id"
          className="px-5 py-1 border rounded-md"
          onChange={filterByInput}
        />
        <div className="space-x-3">
          <button
            className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700 rounded"
            onClick={() => filterByStatus("Pending")}
          >
            Pending
          </button>
          <button
            className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700 rounded"
            onClick={() => filterByStatus("Approved")}
          >
            Approved
          </button>
          <button
            className="px-2 py-1 bg-teal-600 text-white hover:bg-teal-700 rounded"
            onClick={() => filterByStatus("Rejected")}
          >
            Rejected
          </button>
        </div>
      </div>

      {filteredLeaves.length > 0 ? (
        <DataTable columns={columns} data={filteredLeaves} pagination />
      ) : (
        <div className="text-center text-gray-500 mt-10">No leaves to display.</div>
      )}
    </div>
  );
};

export default Table;
