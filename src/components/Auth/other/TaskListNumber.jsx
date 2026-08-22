const TaskListNumbers = ({ data }) => {

    if (!data) return null

    const { taskCounts } = data

    const stats = [
        {
            label: 'New Task',
            count: taskCounts?.newTask ?? 0,
            bg: 'bg-blue-500/20',
            border: 'border-blue-500/40',
            text: 'text-blue-400',
            icon: '🆕',
        },
        {
            label: 'Active',
            count: taskCounts?.active ?? 0,
            bg: 'bg-yellow-500/20',
            border: 'border-yellow-500/40',
            text: 'text-yellow-400',
            icon: '⚡',
        },
        {
            label: 'Completed',
            count: taskCounts?.completed ?? 0,
            bg: 'bg-emerald-500/20',
            border: 'border-emerald-500/40',
            text: 'text-emerald-400',
            icon: '✅',
        },
        {
            label: 'Failed',
            count: taskCounts?.failed ?? 0,
            bg: 'bg-red-500/20',
            border: 'border-red-500/40',
            text: 'text-red-400',
            icon: '❌',
        },
    ]

    return (
        <div className='flex gap-4 mt-8 flex-wrap'>
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className={`flex-1 min-w-[130px] ${stat.bg} border ${stat.border} rounded-xl p-4`}
                >
                    <div className='text-2xl mb-1'>{stat.icon}</div>
                    <p className={`text-3xl font-bold ${stat.text}`}>{stat.count}</p>
                    <p className='text-sm text-gray-400 mt-1'>{stat.label}</p>
                </div>
            ))}
        </div>
    )
}

export default TaskListNumbers