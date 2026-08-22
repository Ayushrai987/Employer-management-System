const Header = (props) => {

    const logOutUser = () => {
        props.changeUser()
    }

    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium text-gray-300'>
                Hello,
                <br />
                <span className='text-3xl font-bold text-white'>
                    {props.data?.firstName || 'Admin'} 👋
                </span>
            </h1>

            <button
                onClick={logOutUser}
                id='logout-btn'
                className='bg-red-600 hover:bg-red-700 active:scale-95 transition-all duration-150 text-base font-medium text-white px-5 py-2 rounded-lg cursor-pointer'
            >
                Log Out
            </button>
        </div>
    )
}

export default Header