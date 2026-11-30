import {configureStore} from '@reduxjs/toolkit';
import userSlice from './userSlice'
import taskSlice from './taskSlice'
import projectSlice from './projectSlice';

export const appStore = configureStore({
    reducer: {
        user: userSlice,
        mytasks: taskSlice,
        myprojects: projectSlice
    }
})