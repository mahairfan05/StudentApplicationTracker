
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from './assets/uet.jpg';
import './admin.css';
import { supabase } from './lib/supabaseClient.js';

async function getDepartmentAdmin(userId) {
    return supabase
        .from('department_admins')
        .select('id, full_name, email, department')
        .eq('id', userId)
        .maybeSingle();
}

async function getTeacherProfile(userId) {
    return supabase
        .from('teachers')
        .select('id, full_name, email, department')
        .eq('id', userId)
        .maybeSingle();
}

async function redirectUser(userId, navigate, requestedRole) {
    if (requestedRole === 'TEACHER') {
        const [adminResult, departmentAdminResult] = await Promise.all([
            supabase.from('admins').select('id').eq('id', userId).maybeSingle(),
            getDepartmentAdmin(userId),
        ]);

        if (adminResult.error) throw adminResult.error;
        if (departmentAdminResult.error) throw departmentAdminResult.error;

        if (adminResult.data || departmentAdminResult.data) {
            await supabase.auth.signOut({ scope: 'local' });
            throw new Error('This account is registered as an admin. Please use Admin Sign In.');
        }

        const { data: teacher, error: teacherError } =
            await getTeacherProfile(userId);

        if (teacherError) throw teacherError;
        if (!teacher) {
            await supabase.auth.signOut({ scope: 'local' });
            throw new Error('This account is not registered as a teacher.');
        }

        navigate('/tdashboard', {
            replace: true,
            state: { teacher }
        });
        return;
    }

    const { data: admin, error: adminError } = await supabase
        .from('admins')
        .select('id, full_name, email')
        .eq('id', userId)
        .maybeSingle();

    if (adminError) throw adminError;

    const { data: departmentAdmin, error: departmentAdminError } =
        await getDepartmentAdmin(userId);

    if (departmentAdminError) throw departmentAdminError;

    if (admin || departmentAdmin) {
        navigate('/admin/dashboard', {
            replace: true,
            state: { admin: admin || departmentAdmin }
        });
        return;
    }

    await supabase.auth.signOut({ scope: 'local' });
    throw new Error('This account is not registered as an administrator.');
}

function Admin() {
    const navigate = useNavigate();
    const location = useLocation();
    const loginRole = location.pathname === '/teacher' ? 'TEACHER' : 'ADMIN';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function restoreSession() {
            try {
                const { data, error: authError } =
                    await supabase.auth.getUser();

                if (!active || authError || !data.user) return;

                await redirectUser(data.user.id, (path, options) => {
                    if (active) navigate(path, options);
                }, loginRole);
            } catch (err) {
                if (active) {
                    console.error('Session verification error:', err);
                    setError(err.message);
                }
            }
        }

        restoreSession();

        return () => {
            active = false;
        };
    }, [loginRole, navigate]);

    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setError('');

        try {
            const { data, error: authError } =
                await supabase.auth.signInWithPassword({
                    email: email.trim(),
                    password
                });

            if (authError) throw authError;

            if (!data.user) {
                throw new Error('Login failed. Please try again.');
            }

            await redirectUser(data.user.id, navigate, loginRole);

        } catch (submitError) {
            console.error('Common login error:', submitError);

            setError(
                submitError.message ||
                'Unable to sign in. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <div className="theader">
                <img
                    src={logo}
                    alt="University logo"
                    width="150"
                />
            </div>

            <main className="tbody">
                <h1 className="answer">
                    {loginRole} SIGN IN
                </h1>

                <form
                    className="student-auth-form"
                    onSubmit={handleSubmit}
                >
                    <label
                        className="student-field-label"
                        htmlFor="staff-email"
                    >
                        EMAIL ADDRESS
                    </label>

                    <input
                        id="staff-email"
                        className="it"
                        type="email"
                        autoComplete="username"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                    />

                    <label
                        className="student-field-label"
                        htmlFor="staff-password"
                    >
                        PASSWORD
                    </label>

                    <input
                        id="staff-password"
                        className="it2"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                    />

                    {error && (
                        <p
                            className="student-auth-error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    <div className="c">
                        <button
                            className="login1"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'PLEASE WAIT…' : 'LOGIN'}
                        </button>
                    </div>
                </form>

                <div className="x">
                    <Link to="/">Back to Home</Link>
                </div>
            </main>
        </>
    );
}

export default Admin;
