import axios from "axios";
import { useNavigate } from "react-router-dom";

export const columns = [
  {
    name: "S.No",
    selector: (row) => row.sno,
    width: "70px"
  },
  {
    name: "Emp ID",
    selector: (row) => row.employeeId,
    width: "120px"
  },
  {
    name: "Name",
    selector: (row) => row.name,
    width: "200px"
  },
  {
    name: "Leave Type",
    selector: (row) => row.leaveType,
    center: true,
    width: "180px"
  },
  {
    name: "Department",
    selector: (row) => row.department, 
    width: "250px"
  },
  {
    name: "Days",
    selector: (row) => row.days, 
    width: "140px"
    
  },
  {
    name: "Status",
    selector: (row) => row.status,
    width: "120px"
  },
  {
    name: "Action",
    selector: (row) => row.action,
    center: true
    
  }
];
export const LeaveButtons = ({Id}) => {
  const navigate = useNavigate();

  const handleView = (id) => {
    navigate(`/admin-dashboard/leaves/${id}`);
  };

  return (
    <button 
    className="px-4 py-1.5 bg-teal-600 text-white hover:bg-teal-700 rounded"
    onClick={() => handleView(Id)}
>      View
    </button>
  );
}
