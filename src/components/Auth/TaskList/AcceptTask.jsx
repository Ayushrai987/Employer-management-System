const AcceptTask = ({ data, taskIdx, onComplete, onFail }) => {
    return (
        <div className='flex-shrink-0 min-h-[260px] w-[300px] p-5 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex flex-col justify-between'>
            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='bg-yellow-500/20 text-yellow-400 text-xs font-semibold px-3 py-1 rounded-full'>
                        ⚡ Active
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

            <div className='flex gap-2 mt-5'>
                <button
                    onClick={() => onComplete(taskIdx)}
                    className='flex-1 bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all duration-150 cursor-pointer rounded-lg font-semibold py-2 text-xs text-white'
                >
                    ✓ Completed
                </button>
                <button
                    onClick={() => onFail(taskIdx)}
                    className='flex-1 bg-red-500/80 hover:bg-red-600 active:scale-95 transition-all duration-150 cursor-pointer rounded-lg font-semibold py-2 text-xs text-white'
                >
                    ✗ Failed
                </button>
            </div>
        </div>
    )
}

export default AcceptTask