import { configureStore } from "@reduxjs/toolkit";
import CURD_Slice from './CURD_Obj/Obj_Slice';

const Store = configureStore({
    reducer:{
        curd:CURD_Slice
    }
});

export default Store;