import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { insert, update,edit,deletes } from '../app/CURD_Obj/Obj_Slice';

const initialValue = {
    empid: '',
    empname: '',
    empemail: '',
    empmobile: '',
    empdept: ''
}
const Home = () => {
  const data = useSelector((state) => state.curd.init);
  const isEdit = useSelector((state) => state.curd.isEdit);
  const dispatch = useDispatch();

  const [formdata, setformdata] = useState(initialValue);

  const handleOnChange = (e) => {
    try {
      const { name, value } = e.target;
      setformdata((prev) => ({
        ...prev,
        [name]: value
      }))
    } catch (error) {
      console.log(error)
    }
  };

  const handeSubmit = (e) =>{
    e.preventDefault();
   isEdit ? dispatch(update(formdata)) : dispatch(insert({...formdata,id : parseInt(formdata.empid)}));
   setformdata(initialValue);
  };

  const handleEdit = (id) =>{
dispatch(edit());
const dummy = {...data.find((emp)=>emp.empid == id)}
setformdata(dummy);
  };

  const handleDelete = (id) =>{
dispatch(deletes(id));
  };

  return (
    <div className='w-full h-screen p-5 flex gap-2'>

      {/* form */}

      <div className='w-1/2 flex flex-col gap-5 p-3 justify-center items-center'>
        <h1 className='text-4xl font-medium text-center'>Employee Details</h1>
        <form action="" onSubmit={handeSubmit} className='flex flex-col justify-center w-1/2 h-auto gap-2'>
          <label htmlFor="" className='text-xl font-normal'>Employee ID</label>
          <input type="text" className='border-1 border-black/40 focus:outline-none p-3 w-full' name='empid' onChange={handleOnChange} value={formdata.empid}/>
          <label htmlFor="" className='text-xl font-normal'>Employee Name</label>
          <input type="text" className='border-1 border-black/40 focus:outline-none p-3 w-full' name='empname' onChange={handleOnChange} value={formdata.empname}/>
          <label htmlFor="" className='text-xl font-normal'>Employee Email</label>
          <input type="text" className='border-1 border-black/40 focus:outline-none p-3 w-full' name='empemail' onChange={handleOnChange} value={formdata.empemail}/>
          <label htmlFor="" className='text-xl font-normal'>Employee Mobile</label>
          <input type="text" className='border-1 border-black/40 focus:outline-none p-3 w-full' name='empmobile' onChange={handleOnChange} value={formdata.empmobile}/>
          <label htmlFor="" className='text-xl font-normal'>Employee Department</label>
          <input type="text" className='border-1 border-black/40 focus:outline-none p-3 w-full' name='empdept' onChange={handleOnChange} value={formdata.empdept}/>
          <button type='submit' className='p-3 bg-green-700 w-1/4 rounded-md mt-5 cursor-pointer mx-auto font-normal text-white'> {isEdit ? 'Update' : 'Insert'} </button>
        </form>
      </div>

      {/* table */}
      <div className='w-1/2 bg-gray-500 p-3'>
        <h1 className='text-4xl font-semibold text-center'>Table</h1>
        <table className='w-full border-1 border-black p-3 py-5 mt-5'>
          <thead className='w-full text-center'>
            <tr className='w-full text-center bg-white'>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Emp ID</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Emp Name</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Emp Email</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Emp Mobile</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Emp Dept</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Edit</th>
              <th className='border-1 border-black/50 px-auto py-4 text-lg'>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((value)=>(
              <tr className='w-full text-center text-white' key={value.empid}>
              <td className='border-1 border-white px-auto py-4 text-md'>{value.empid}</td>
              <td className='border-1 border-white px-auto py-4 text-md'>{value.empname}</td>
              <td className='border-1 border-white px-auto py-4 text-md'>{value.empemail}</td>
              <td className='border-1 border-white px-auto py-4 text-md'>{value.empmobile}</td>
              <td className='border-1 border-white px-auto py-4 text-md'>{value.empdept}</td>
              <td className='border-1 border-white px-auto py-4 text-md'>
                <button className='p-2 bg-blue-500 rounded-md text-white cursor-pointer' onClick={()=>handleEdit(value.empid)}>Edit</button>
              </td>
              <td className='border-1 border-white px-auto py-4 text-md'>
                <button className='p-2 bg-red-500 rounded-md text-white cursor-pointer' onClick={()=>handleDelete(value.empid)}>Delete</button></td>
            </tr>
            ))}
            
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Home