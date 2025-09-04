import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  edit,
} from "../app/CURD_Obj/Obj_Slice";

const initialValue = {
  empid: "",
  empname: "",
  empemail: "",
  empmobile: "",
  empdept: "",
};

const Home = () => {
  const dispatch = useDispatch();
  const { init, isEdit, loading, error } = useSelector(
    (state) => state.curd
  );

  const [formdata, setFormdata] = useState(initialValue);

  // fetch init on load
  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  // input change handler
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      dispatch(updateEmployee({ id: formdata._id, data: formdata }));
    } else {
      dispatch(createEmployee(formdata));
    }
    setFormdata(initialValue);
  };

  // edit handler
  const handleEdit = (emp) => {
    dispatch(edit());
    setFormdata(emp);
  };

  // delete handler
  const handleDelete = (id) => {
    dispatch(deleteEmployee(id));
  };

  return (
    <div className="w-full h-screen p-5 flex gap-2">
      {/* form */}
      <div className="w-1/2 flex flex-col gap-5 p-3 justify-center items-center">
        <h1 className="text-4xl font-medium text-center">Employee Details</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-center w-1/2 h-auto gap-2"
        >
          <label className="text-xl font-normal">Employee ID</label>
          <input
            type="text"
            className="border border-black/40 focus:outline-none p-3 w-full"
            name="empid"
            onChange={handleOnChange}
            value={formdata.empid}
          />
          <label className="text-xl font-normal">Employee Name</label>
          <input
            type="text"
            className="border border-black/40 focus:outline-none p-3 w-full"
            name="empname"
            onChange={handleOnChange}
            value={formdata.empname}
          />
          <label className="text-xl font-normal">Employee Email</label>
          <input
            type="text"
            className="border border-black/40 focus:outline-none p-3 w-full"
            name="empemail"
            onChange={handleOnChange}
            value={formdata.empemail}
          />
          <label className="text-xl font-normal">Employee Mobile</label>
          <input
            type="text"
            className="border border-black/40 focus:outline-none p-3 w-full"
            name="empmobile"
            onChange={handleOnChange}
            value={formdata.empmobile}
          />
          <label className="text-xl font-normal">Employee Department</label>
          <input
            type="text"
            className="border border-black/40 focus:outline-none p-3 w-full"
            name="empdept"
            onChange={handleOnChange}
            value={formdata.empdept}
          />
          <button
            type="submit"
            className="p-3 bg-green-700 w-1/4 rounded-md mt-5 cursor-pointer mx-auto font-normal text-white"
          >
            {isEdit ? "Update" : "Insert"}
          </button>
        </form>
      </div>

      {/* table */}
      <div className="w-1/2 bg-gray-500 p-3">
        <h1 className="text-4xl font-semibold text-center">Table</h1>
        {loading && <p className="text-white text-center">Loading...</p>}
        {error && (
          <p className="text-red-500 text-center">Error: {error}</p>
        )}
        <table className="w-full border border-black p-3 py-5 mt-5">
          <thead className="w-full text-center">
            <tr className="w-full text-center bg-white">
              <th className="border border-black/50 px-auto py-4 text-lg">
                Emp ID
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Emp Name
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Emp Email
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Emp Mobile
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Emp Dept
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Edit
              </th>
              <th className="border border-black/50 px-auto py-4 text-lg">
                Delete
              </th>
            </tr>
          </thead>
          <tbody>
            {init.map((emp) => (
              <tr className="w-full text-center text-white" key={emp._id}>
                <td className="border border-white px-auto py-4 text-md">
                  {emp.empid}
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  {emp.empname}
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  {emp.empemail}
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  {emp.empmobile}
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  {emp.empdept}
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  <button
                    className="p-2 bg-blue-500 rounded-md text-white cursor-pointer"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
                </td>
                <td className="border border-white px-auto py-4 text-md">
                  <button
                    className="p-2 bg-red-500 rounded-md text-white cursor-pointer"
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
