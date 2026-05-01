import React, { useState } from 'react';
import api from './api/axios';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [form, setForm] = useState({ username: '', password: '' });

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Gọi tới AuthController
            const res = await api.post('/auth/login', {
                Username: form.username,
                Password: form.password
            });
            if (res.data.success) {
                alert("Chào mừng đến với Vườn Viễn Xứ!");
                setIsLoggedIn(true);
            }
        } catch (err) {
            alert(err.response?.data?.message || "Sai tài khoản!");
        }
    };

    if (!isLoggedIn) {
        return (
            <div style={{ padding: '50px', textAlign: 'center' }}>
                <h2>ĐĂNG NHẬP HỆ THỐNG</h2>
                <form onSubmit={handleLogin}>
                    <input type="text" placeholder="Tài khoản" onChange={e => setForm({ ...form, username: e.target.value })} /><br />
                    <input type="password" placeholder="Mật khẩu" onChange={e => setForm({ ...form, password: e.target.value })} style={{ margin: '10px' }} /><br />
                    <button type="submit">Vào hệ thống</button>
                </form>
            </div>
        );
    }

    return <Dashboard />;
}

// Giao diện chính sau khi đăng nhập
function Dashboard() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>QUẢN LÝ VƯỜN VIỄN XỨ</h1>
            <hr />
            <div style={{ display: 'flex', gap: '20px' }}>
                <button onClick={() => window.location.href = '/san-pham'}>Quản lý Sản Phẩm</button>
                <button onClick={() => window.location.href = '/kho'}>Kiểm tra Kho</button>
            </div>
        </div>
    );
}

export default App;