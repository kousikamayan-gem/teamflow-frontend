import { createSlice } from "@reduxjs/toolkit"
const taskSlice = createSlice({
    name: 'mytasks',
    initialState: [],
    reducers: {
        setTasks: (state, action) => {
            return action.payload
        },
        addTasks: (state, action) => {
            state.push(action.payload)
        },
        deleteTask : (state, action) => {
            const {taskId} = action.payload;
            return state.filter((t) => t.id !== taskId);
        }
    }
})

export const {addTasks, setTasks, deleteTask} = taskSlice.actions;
export default taskSlice.reducer;

