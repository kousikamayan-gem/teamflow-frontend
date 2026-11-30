import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginSignup from './pages/LoginSignup'
import Dashboard from './pages/Dashboard'
import TaskDetails from './pages/TaskDetails'
import ProjectDetails from './pages/ProjectDetails'
import { Provider } from 'react-redux'
import { appStore} from './utils/appStore'

function App() {

  return (
    <Provider store ={appStore}>
    <Routes>
      <Route path="/" element = {<Navigate to="/login-signup" />} />
      <Route path="/login-signup" element = {<LoginSignup />} />
      <Route path="/dashboard" element = {<Dashboard />} />
      <Route path="/tasks/:taskId" element = {<TaskDetails />} />
      <Route path="/projects/:projectId" element = {<ProjectDetails />} />
    </Routes>
    </Provider>
  )
}

export default App;
