
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {

    return (
        <div className='p-4 md:p-10 bg-[#111] min-h-screen'>
            <Header changeUser={props.changeUser} data={props.data} />
            <TaskListNumbers data={props.data} />
            <TaskList data={props.data} />
        </div>
    )
}

export default EmployeeDashboard