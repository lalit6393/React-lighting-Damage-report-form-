import { useEffect } from 'react';
import { useState } from 'react'

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isValid, setIsValid] = useState(false);
    const [isPending, setIsPending] = useState(false);

    const validate = () => {

        const errors = {};

        if (!email.trim()) {
            errors.email = "Email Requied!";
        }

        if (!password.trim()) {
            errors.password = "Password Required!"
        }

        const isValid = Object.keys(errors).length === 0;
        setIsValid(isValid);
        setErrors(errors);
    }

    const handleTouched = (e) => {
        setTouched((prev) => ({ ...prev, [e.target.name]: true }));
        validate();
    }

    const handleChange = (e) => {
        if (e.target.name === 'email') {
            setEmail(e.target.value);
        }

        if (e.target.name === 'password') {
            setPassword(e.target.value);
        }
    }

    const handleLogin = async (e) => {

        setIsPending(true);
        e.preventDefault();
        setErrors({});

        try {
            const response = await fetch(`http://localhost:4000/token`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (result?.token) {
                setToken(result);
            }
            setErrors({});
        } catch (err) {
            setErrors({ common: 'Server Error! Please try again.' });
        }
        setTouched({});
        setIsPending(false);
    }

    useEffect(() => {
        validate();
    }, [email, password])

    return (
        <div className='container min-vh-100 d-flex justify-content-center align-items-center'>
            <form className='row g-2 max-w-600 border border-2 rounded-3 shadow-sm px-5 py-3' onSubmit={handleLogin}>
                <h3 className='col-12 fs-2 fw-semibold'>Login To Get Access</h3>
                <label htmlFor='email' className='form-label col-sm-3'>Email</label>
                <div className='col-sm-9'>
                    <input
                        type='email'
                        name='email'
                        id='email'
                        placeholder='Put your email'
                        className='form-control'
                        value={email}
                        onChange={handleChange}
                        onBlur={handleTouched}
                    />
                    {
                        touched?.email && errors?.email && <small className='text-danger'>{errors.email}</small>
                    }
                </div>
                <label htmlFor='password' className='form-label col-sm-3'>Password</label>
                <div className='col-sm-9'>
                    <input
                        type='password'
                        name='password'
                        placeholder='Type your password'
                        id='password'
                        className='form-control'
                        value={password}
                        onChange={handleChange}
                        onBlur={handleTouched}
                    />
                    {
                        touched?.password && errors?.password && <small className='text-danger'>{errors.password}</small>
                    }
                </div>
                {errors?.common && (
                    <div className="col-12">
                        <div className="alert alert-danger py-1 m-0" role="alert">
                            {errors.common}
                        </div>
                    </div>
                )}
                <button type='submit' className='btn btn-primary mt-3' disabled={!isValid || isPending}>
                    {isPending ? 'Logging...': 'Login'}
                    </button>
            </form>
        </div>
    )
}

export default Login
