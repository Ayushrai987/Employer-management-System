import { useContext, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Auth/DashBoard/EmployeeDashboard'
import AdminDashboard from './components/Auth/DashBoard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

    // Lazy initializers run only once — safe, no useEffect needed
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('loggedInUser')
            if (stored) {
                const parsed = JSON.parse(stored)
                if (parsed && parsed.role) return parsed.role
            }
        } catch {
            localStorage.removeItem('loggedInUser')
        }
        return null
    })

    const [loggedInUserData, setLoggedInUserData] = useState(() => {
        try {
            const stored = localStorage.getItem('loggedInUser')
            if (stored) {
                const parsed = JSON.parse(stored)
                if (parsed && parsed.role === 'employee') return parsed.data || null
            }
        } catch { /* already cleared above */ }
        return null
    })

    const [userData] = useContext(AuthContext)

    const handleLogin = (email, password) => {

        // ADMIN
        if (
            email === 'admin@example.com' &&
            password === '123'
        ) {

            setUser('admin')

            localStorage.setItem(
                'loggedInUser',
                JSON.stringify({
                    role: 'admin'
                })
            )

            return true
        }

        // EMPLOYEE
        if (userData) {

            const employee = userData.find(
                (e) =>
                    email === e.email &&
                    password === e.password
            )

            if (employee) {

                setUser('employee')
                setLoggedInUserData(employee)

                localStorage.setItem(
                    'loggedInUser',
                    JSON.stringify({
                        role: 'employee',
                        data: employee
                    })
                )

                return true
            }
        }

        return false
    }

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser')
        setUser(null)
        setLoggedInUserData(null)
    }

    return (
        <>
            {!user && (
                <Login handleLogin={handleLogin} />
            )}

            {user === 'admin' && (
                <AdminDashboard
                    changeUser={handleLogout}
                />
            )}

            {user === 'employee' && (
                <EmployeeDashboard
                    changeUser={handleLogout}
                    data={loggedInUserData}
                />
            )}
        </>
    )
}

export default App