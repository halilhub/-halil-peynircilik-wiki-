import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Axios instance with base URL for our PHP backend
    const api = axios.create({
        baseURL: import.meta.env.DEV ? 'http://localhost:8000' : '/api',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    // Intercept requests to inject the token if available
    api.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        // If sending FormData, remove Content-Type so Axios auto-sets the correct multipart boundary
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type'];
        }
        return config;
    });

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const res = await api.get('/auth.php?action=me');
                    if (res.data.success) {
                        setUser(res.data.user);
                    } else {
                        localStorage.removeItem('token');
                        setUser(null);
                    }
                } catch (error) {
                    console.error('Failed to fetch user:', error);
                    localStorage.removeItem('token');
                    setUser(null);
                }
            }
            setLoading(false);
        };

        fetchUser();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await api.post('/auth.php?action=login', { email, password });
            if (res.data.success) {
                localStorage.setItem('token', res.data.token);
                setUser(res.data.user);
                return { success: true };
            }
            return { success: false, message: res.data.message };
        } catch (error) {
            if (!error.response) {
                return { success: false, message: 'PHP Sunucusu çalışmıyor. Lütfen terminalde "php -S localhost:8000 -t api/" komutunun açık olduğundan emin olun.' };
            }
            return { success: false, message: 'Sunucu hatası.' };
        }
    };

    const register = async (username, email, password) => {
        try {
            const res = await api.post('/auth.php?action=register', { username, email, password });
            return res.data;
        } catch (error) {
            return { success: false, message: 'Sunucu hatası.' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const updateProfile = async (formData) => {
        try {
            const res = await api.post('/auth.php?action=update_profile', formData);
            if (res.data.success) {
                setUser({
                    ...user,
                    username: res.data.user.username,
                    profile_pic: res.data.user.profile_pic || user.profile_pic
                });
            }
            return res.data;
        } catch (error) {
            return { success: false, message: 'Güncelleme hatası' };
        }
    }

    const updateAccount = async (currentPassword, newEmail, newPassword) => {
        try {
            const res = await api.post('/auth.php?action=update_account', {
                current_password: currentPassword,
                new_email: newEmail,
                new_password: newPassword
            });
            if (res.data.success) {
                if (newEmail) {
                    setUser({ ...user, email: newEmail });
                }
            }
            return res.data;
        } catch (error) {
            return { success: false, message: 'Güncelleme hatası.' };
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, updateAccount, api }}>
            {children}
        </AuthContext.Provider>
    );
};
