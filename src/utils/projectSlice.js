import { createSlice } from "@reduxjs/toolkit";
const projectSlice = createSlice({
    name: 'myprojects',
    initialState: [],
    reducers: {
        setProjects: (state, action) => {
            return action.payload;
        },
        addProject: (state, action) => {
            state.push(action.payload);
        },
        addTaskToProject : (state, action) => {
            const {projectId, task} = action.payload;
            const project = state.find(p=> p.id === projectId)
            // console.log("Found project:", project);
            if(project) {
                // project.tasks ??= [];
                project.tasks.push(task);
            }
            // console.log("Found project2:", project);
        },
        deleteProject : (state, action) => {
            const {projectId} = action.payload;
            return state.filter(p =>p.id !== projectId);
        }
    }
})

export const {setProjects, addProject, addTaskToProject, deleteProject} = projectSlice.actions;
export default projectSlice.reducer;