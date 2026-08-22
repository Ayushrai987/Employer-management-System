const CompleteTask = ({ data }) => {
    return (
        <div className='flex-shrink-0 min-h-[260px] w-[300px] p-5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex flex-col justify-between'>
            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full'>
                        ✅ Completed
                    </span>
                    <span className='text-xs text-gray-400'>{data.taskDate}</span>
                </div>

                <span className='inline-block bg-white/10 text-gray-300 text-xs px-2 py-0.5 rounded mb-3'>
                    {data.category}
                </span>

                <h2 className='text-lg font-bold text-white leading-snug'>
                    {data.taskTitle}
                </h2>
                <p className='text-sm text-gray-400 mt-2 leading-relaxed'>
                    {data.taskDescription}
                </p>
            </div>

            <div className='mt-5'>
                <div className='w-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-lg font-semibold py-2 text-xs text-center'>
                    Task Completed 🎉
                </div>
            </div>
        </div>
    )
}

export default CompleteTask