import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import { useContext } from 'react'
import { AuthContext } from '../../../context/AuthProvider'
import { updateLocalStorage } from '../../../utils/localStorage'

const TaskList = ({ data }) => {

    const [userData, setUserData] = useContext(AuthContext)

    if (!data || !data.tasks || data.tasks.length === 0) {
        return (
            <div className='mt-10 flex items-center justify-center h-40 border border-white/10 rounded-xl'>
                <p className='text-gray-500 text-sm'>No tasks assigned yet.</p>
            </div>
        )
    }

    // Update a specific task for this employee by index
    const updateTask = (taskIdx, updatedTask) => {
        const updatedEmployees = userData.map((emp) => {
            if (emp.id === data.id) {
                const updatedTasks = emp.tasks.map((t, i) =>
                    i === taskIdx ? updatedTask : t
                )

                // Recalculate task counts from the updated tasks array
                const taskCounts = {
                    newTask: updatedTasks.filter((t) => t.newTask && !t.active && !t.completed && !t.failed).length,
                    active: updatedTasks.filter((t) => t.active).length,
                    completed: updatedTasks.filter((t) => t.completed).length,
                    failed: updatedTasks.filter((t) => t.failed).length,
                }

                return { ...emp, tasks: updatedTasks, taskCounts }
            }
            return emp
        })

        setUserData(updatedEmployees)
        updateLocalStorage(updatedEmployees)
    }

    const handleAccept = (taskIdx) => {
        const task = data.tasks[taskIdx]
        updateTask(taskIdx, { ...task, active: true, newTask: false })
    }

    const handleComplete = (taskIdx) => {
        const task = data.tasks[taskIdx]
        updateTask(taskIdx, { ...task, active: false, completed: true, failed: false })
    }

    const handleFail = (taskIdx) => {
        const task = data.tasks[taskIdx]
        updateTask(taskIdx, { ...task, active: false, failed: true, completed: false })
    }

    return (
        <div
            id='tasklist'
            className='min-h-[280px] overflow-x-auto flex items-start justify-start gap-5 flex-nowrap w-full py-3 mt-10'
        >
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return (
                        <AcceptTask
                            key={idx}
                            data={elem}
                            taskIdx={idx}
                            onComplete={handleComplete}
                            onFail={handleFail}
                        />
                    )
                }
                if (elem.newTask) {
                    return (
                        <NewTask
                            key={idx}
                            data={elem}
                            taskIdx={idx}
                            onAccept={handleAccept}
                        />
                    )
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} />
                }
                return null
            })}
        </div>
    )
}

export default TaskList