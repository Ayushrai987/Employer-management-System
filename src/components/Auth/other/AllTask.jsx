import { useContext } from 'react'
import { AuthContext } from '../../../context/AuthProvider'

const AllTask = () => {

    const [userData] = useContext(AuthContext)

    if (!userData || userData.length === 0) {
        return (
            <div className='bg-[#1c1c1c] p-6 rounded-xl border border-white/5 mt-5'>
                <p className='text-gray-500 text-center py-4'>No employee data available.</p>
            </div>
        )
    }

    return (
        <div className='bg-[#1c1c1c] p-5 rounded-xl border border-white/5 mt-5'>
            <h2 className='text-lg font-semibold text-white mb-4'>Employee Task Overview</h2>

            <div className='overflow-x-auto'>
                <div className='min-w-[480px]'>
                    {/* Table Header */}
                    <div className='bg-emerald-600/20 border border-emerald-500/30 mb-2 py-2 px-4 flex justify-between rounded-lg'>
                        <h2 className='text-sm font-semibold text-emerald-400 w-1/5'>Employee</h2>
                        <h3 className='text-sm font-semibold text-blue-400 w-1/5'>New</h3>
                        <h3 className='text-sm font-semibold text-yellow-400 w-1/5'>Active</h3>
                        <h3 className='text-sm font-semibold text-white w-1/5'>Completed</h3>
                        <h3 className='text-sm font-semibold text-red-400 w-1/5'>Failed</h3>
                    </div>

                    {/* Table Rows */}
                    <div>
                        {userData.map((elem) => (
                            <div
                                key={elem.id}
                                className='border border-white/10 hover:border-emerald-500/40 hover:bg-white/2 transition-all duration-150 mb-2 py-3 px-4 flex justify-between rounded-lg'
                            >
                                <h2 className='text-sm font-semibold text-white w-1/5'>
                                    {elem.firstName}
                                </h2>

                                <span className='text-sm font-bold w-1/5'>
                                    <span className='bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-md text-xs'>
                                        {elem.taskCounts.newTask}
                                    </span>
                                </span>

                                <span className='text-sm font-bold w-1/5'>
                                    <span className='bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-md text-xs'>
                                        {elem.taskCounts.active}
                                    </span>
                                </span>

                                <span className='text-sm font-bold w-1/5'>
                                    <span className='bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md text-xs'>
                                        {elem.taskCounts.completed}
                                    </span>
                                </span>

                                <span className='text-sm font-bold w-1/5'>
                                    <span className='bg-red-500/20 text-red-400 px-2 py-0.5 rounded-md text-xs'>
                                        {elem.taskCounts.failed}
                                    </span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AllTask