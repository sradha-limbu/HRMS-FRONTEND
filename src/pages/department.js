import React, { useState } from 'react';
import axios from 'axios';
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handelsubmit(event) {
        e.preventDefault();
        try{
            const res = await axios.post('https://localhost:3000/api/login', { email, password });

            console.log(res.data);
            console.log(res.data.data.token);
            console.log("res.data.user");
        }catch (error) {
            const message = error.response?.data?.message || "An error occurred. Please try again.";
            console.log(message);
        }
    }
    return
    }
