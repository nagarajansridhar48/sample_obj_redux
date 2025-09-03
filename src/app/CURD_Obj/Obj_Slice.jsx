import { createSlice } from '@reduxjs/toolkit';

const init = [{
    empid: 1,
    empname: 'sridhar',
    empemail: 'sri@gmail.com',
    empmobile: '0000000000',
    empdept: 'developer'
}, {
    empid: 2,
    empname: "Shyas",
    empemail: "shyas@gmail.com",
    empmobile: '1111111111',
    empdept: "Training Head",
}]

const CURD_Slice = createSlice({
    name: 'Obj_curd',
    initialState: {
        init,
        isEdit: false
    },
    reducers: {
        insert: (state, action) => {
            state.init.push(action.payload);
        },
        edit:(state)=>{state.isEdit = true},
        update:(state,action)=>{
            const {empid,empname,empemail,empmobile,empdept} = action.payload;
            const updated_data = state.init.find(emp=>emp.empid === empid);
            if(updated_data)
            {
                updated_data.empname = empname;
                updated_data.empemail = empemail;
                updated_data.empmobile = empmobile;
                updated_data.empdept = empdept;
            };
            state.isEdit = false;
        },
        deletes:(state,action)=>{
            state.init = state.init.filter((emp)=> emp.empid !== action.payload)
        }
    }
});

export const {insert,edit,update,deletes} = CURD_Slice.actions;
export default CURD_Slice.reducer;