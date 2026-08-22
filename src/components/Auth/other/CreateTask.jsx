import { useContext, useState } from 'react'
import { AuthContext } from '../../../context/AuthProvider'
import { updateLocalStorage } from '../../../utils/localStorage'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const [successMsg, setSuccessMsg] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        setSuccessMsg('')
        setErrorMsg('')

        // Build the task object directly (fixes the setState race condition)
        const newTask = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false,
        }

        // Find the employee by firstName (case-insensitive match)
        const targetEmployee = userData.find(
            (emp) => emp.firstName.toLowerCase() === assignTo.toLowerCase().trim()
        )

        if (!targetEmployee) {
            setErrorMsg(`No employee found with name "${assignTo}". Please check the name and try again.`)
            return
        }

        // Deep-copy and mutate
        const updatedData = userData.map((emp) => {
            if (emp.id === targetEmployee.id) {
                return {
                    ...emp,
                    tasks: [...emp.tasks, newTask],
                    taskCounts: {
                        ...emp.taskCounts,
                        newTask: emp.taskCounts.newTask + 1,
                    },
                }
            }
            return emp
        })

        setUserData(updatedData)
        updateLocalStorage(updatedData) // persist to localStorage

        setSuccessMsg(`Task "${taskTitle}" successfully assigned to ${targetEmployee.firstName}!`)

        // Reset form
        setTaskTitle('')
        setCategory('')
        setAssignTo('')
        setTaskDate('')
        setTaskDescription('')
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-5 rounded-xl border border-white/5'>
            <h2 className='text-lg font-semibold text-white mb-4'>Create New Task</h2>

            {successMsg && (
                <div className='mb-4 px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 rounded-lg text-emerald-400 text-sm'>
                    ✅ {successMsg}
                </div>
            )}
            {errorMsg && (
                <div className='mb-4 px-4 py-2 bg-red-500/20 border border-red-500/40 rounded-lg text-red-400 text-sm'>
                    ⚠️ {errorMsg}
                </div>
            )}

            <form
                onSubmit={submitHandler}
                className='flex flex-col md:flex-row w-full items-start justify-between gap-4'
            >
                <div className='w-full md:w-1/2 md:pr-4'>
                    <div className='mb-4'>
                        <label className='block text-sm text-gray-400 mb-1'>Task Title</label>
                        <input
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            required
                            className='text-sm text-white py-2 px-3 w-full rounded-lg outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors placeholder:text-gray-600'
                            type='text'
                            placeholder='e.g. Design new landing page'
                        />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm text-gray-400 mb-1'>Due Date</label>
                        <input
                            value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            required
                            className='text-sm text-white py-2 px-3 w-full rounded-lg outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors'
                            type='date'
                        />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm text-gray-400 mb-1'>Assign To</label>
                        <input
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            required
                            className='text-sm text-white py-2 px-3 w-full rounded-lg outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors placeholder:text-gray-600'
                            type='text'
                            placeholder='Employee first name (e.g. Arjun)'
                        />
                        <p className='text-xs text-gray-600 mt-1'>
                            Employees: Arjun, Sneha, Ravi, Priya, Karan
                        </p>
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm text-gray-400 mb-1'>Category</label>
                        <input
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                            className='text-sm text-white py-2 px-3 w-full rounded-lg outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors placeholder:text-gray-600'
                            type='text'
                            placeholder='e.g. Design, Development, QA'
                        />
                    </div>
                </div>

                <div className='w-full md:w-1/2 flex flex-col items-start'>
                    <label className='block text-sm text-gray-400 mb-1'>Description</label>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        required
                        className='w-full h-44 text-sm text-white py-2 px-4 rounded-lg outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors resize-none placeholder:text-gray-600'
                        placeholder='Describe the task in detail...'
                    />
                    <button
                        type='submit'
                        className='bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all duration-150 cursor-pointer py-3 px-5 rounded-lg text-sm font-semibold mt-4 w-full text-white'
                    >
                        ＋ Create Task
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask