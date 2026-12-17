import { use } from "react";

const API_URL = 'https://6b243a7923a1e67741022753.mockapi.io/users';

export const registerUser = async (username, email, password) => {
    try {

        const usersResponse = await fetch(API_URL);

        if (!usersResponse.ok) {
            throw new Error('Could not connect to the server.');
        }

        const users = await usersResponse.json();

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (existingUser) {
            throw new Error('An account with this email already exists.');
        }

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: username.trim(),
                email: email.trim().toLowerCase(),
                password: password,
            }),
        });

        if (!response.ok) {
            throw new Error('Registration failed. Please try again.');
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

export const loginUser = async (email, password) => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Could not connect to the server.');
        }

        const users = await response.json();

        const user = users.find(
            item =>
                item.email.toLowerCase() === email.trim().toLowerCase() &&
                item.password === password
        );

        if (!user) {
            throw new Error('Incorrect email or password.');
        }
        
        return user;

    } catch (error) {
        throw error;
    }
};