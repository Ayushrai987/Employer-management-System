import { useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        setErrorMsg('')
        const success = handleLogin(email, password)
        if (!success) {
            setErrorMsg('Invalid credentials. Please check your email and password.')
        } else {
            setEmail('')
            setPassword('')
        }
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center bg-[#111] px-4'>

            <div className='w-full max-w-sm'>

                {/* Logo / Branding */}
                <div className='text-center mb-8'>
                    <div className='inline-flex items-center justify-center w-14 h-14 bg-emerald-600/20 border border-emerald-500/30 rounded-2xl mb-4'>
                        <span className='text-2xl'>🏢</span>
                    </div>
                    <h1 className='text-2xl font-bold text-white'>Employee Management</h1>
                    <p className='text-gray-500 text-sm mt-1'>Sign in to your account</p>
                </div>

                {/* Card */}
                <div className='border border-white/10 bg-white/3 rounded-2xl p-8 backdrop-blur-sm'>

                    {/* Inline error message */}
                    {errorMsg && (
                        <div className='mb-4 px-4 py-2.5 bg-red-500/15 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-2'>
                            <span>⚠️</span>
                            <span>{errorMsg}</span>
                        </div>
                    )}

                    <form
                        onSubmit={submitHandler}
                        className='flex flex-col gap-4'
                    >
                        <div>
                            <label
                                htmlFor='login-email'
                                className='block text-sm text-gray-400 mb-1.5'
                            >
                                Email Address
                            </label>
                            <input
                                id='login-email'
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setErrorMsg('') }}
                                required
                                className='w-full text-white outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors duration-200 font-medium text-base py-2.5 px-4 rounded-xl placeholder:text-gray-600'
                                type='email'
                                placeholder='admin@example.com'
                                autoComplete='email'
                            />
                        </div>

                        <div>
                            <label
                                htmlFor='login-password'
                                className='block text-sm text-gray-400 mb-1.5'
                            >
                                Password
                            </label>
                            <input
                                id='login-password'
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setErrorMsg('') }}
                                required
                                className='w-full text-white outline-none bg-white/5 border border-white/10 focus:border-emerald-500 transition-colors duration-200 font-medium text-base py-2.5 px-4 rounded-xl placeholder:text-gray-600'
                                type='password'
                                placeholder='••••••••'
                                autoComplete='current-password'
                            />
                        </div>

                        <button
                            id='login-submit'
                            type='submit'
                            className='mt-2 text-white border-none outline-none bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition-all duration-150 font-semibold text-base py-3 w-full rounded-xl cursor-pointer'
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Demo credentials hint */}
                    <div className='mt-6 p-3 bg-white/3 border border-white/5 rounded-xl'>
                        <p className='text-xs text-gray-500 font-semibold mb-1.5 uppercase tracking-wide'>Demo Credentials</p>
                        <p className='text-xs text-gray-400'>
                            <span className='text-gray-300 font-medium'>Admin:</span> admin@example.com / 123
                        </p>
                        <p className='text-xs text-gray-400 mt-0.5'>
                            <span className='text-gray-300 font-medium'>Employee:</span> e@e.com / 123
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Login