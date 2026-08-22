const FailedTask = ({ data }) => {
    return (
        <div className='flex-shrink-0 min-h-[260px] w-[300px] p-5 bg-red-500/10 border border-red-500/30 rounded-xl flex flex-col justify-between'>
            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='bg-red-500/20 text-red-400 text-xs font-semibold px-3 py-1 rounded-full'>
                        ❌ Failed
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
                <div className='w-full bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg font-semibold py-2 text-xs text-center'>
                    Task Failed
                </div>
            </div>
        </div>
    )
}

export default FailedTask