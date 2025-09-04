import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:7010/employees";
export const fetchEmployees = createAsyncThunk(
    "Obj_curd/fetchEmployees",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get('http://localhost:7010/getemployees');
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);
// Create Employee
export const createEmployee = createAsyncThunk(
    "Obj_curd/createEmployee",
    async (employeeData, { rejectWithValue }) => {
        try {
            const res = await axios.post(API_URL, employeeData);
            return res.data.data; 
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

// Update Employee
export const updateEmployee = createAsyncThunk(
    "Obj_curd/updateEmployee",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const res = await axios.put(`http://localhost:7010/updateemployee?id=${id}`, data);
            return res.data.data; 
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);

// Delete Employee
export const deleteEmployee = createAsyncThunk(
    "Obj_curd/deleteEmployee",
    async (id, { rejectWithValue }) => {
        try {
            await axios.delete(`http://localhost:7010/deleteemployee?id=${id}`);
            return id;
        } catch (err) {
            return rejectWithValue(err.response?.data || err.message);
        }
    }
);


const CURD_Slice = createSlice({
    name: 'Obj_curd',
    initialState: {
        init: [],
        isEdit: false,
        loading: false,
        error: null,
    },
    reducers: {
        // insert: (state, action) => {
        //     state.init.push(action.payload);
        // },
        edit: (state) => { state.isEdit = true },
        // update: (state, action) => {
        //     const { empid, empname, empemail, empmobile, empdept } = action.payload;
        //     const updated_data = state.init.find(emp => emp.empid === empid);
        //     if (updated_data) {
        //         updated_data.empname = empname;
        //         updated_data.empemail = empemail;
        //         updated_data.empmobile = empmobile;
        //         updated_data.empdept = empdept;
        //     };
        //     state.isEdit = false;
        // },
        // deletes: (state, action) => {
        //     state.init = state.init.filter((emp) => emp.empid !== action.payload)
        // }
    },
    extraReducers: (builder) => {
        // ✅ Fetch
        builder.addCase(fetchEmployees.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchEmployees.fulfilled, (state, action) => {
            state.loading = false;
            state.init = action.payload;
        });
        builder.addCase(fetchEmployees.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });

        // ✅ Create
        builder.addCase(createEmployee.fulfilled, (state, action) => {
            state.init.push(action.payload);
        });

        // ✅ Update
        builder.addCase(updateEmployee.fulfilled, (state, action) => {
            const index = state.init.findIndex(
                (emp) => emp._id === action.payload._id
            );
            if (index !== -1) {
                state.init[index] = action.payload;
            }
        });

        // ✅ Delete
        builder.addCase(deleteEmployee.fulfilled, (state, action) => {
            state.init = state.init.filter(
                (emp) => emp._id !== action.payload
            );
        });
    },
});

export const { edit } = CURD_Slice.actions;
export default CURD_Slice.reducer;