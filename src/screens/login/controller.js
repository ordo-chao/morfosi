import Config from 'react-native-config';

import { useMutation, useQueryClient } from '../../query/index.js';

import { Keychain } from '../../storage';
import { database } from '../../database';
import { displayLocalNotification } from '../../notifications';

import { signInWithGoogle } from '../../services/googleAuth.service.js';

import {
    signInWithMicrosoft,
    connectMicrosoftAccount,
} from '../../services/microsoftAuth.service.js';


// ==========================================
// Authentication Controller
// ==========================================

export const useAuthController = (navigation, posthog) => {

    const queryClient = useQueryClient();

    // ======================================
    // Save User Data
    // ======================================

    const saveUserData = async (data) => {

        await database.write(async () => {

            await database.get('users').create((user) => {

                user.user_id = data.id;
                user.first_name = data.first_name;
                user.last_name = data.last_name;
                user.email = data.email;
                user.role = data.role;
                user.phone = data.phone;
                user.is_active = data.is_active;
                user.last_seen = data.last_seen;
                user.created_at = data.created_at;
                user.updated_at = data.updated_at;
                user.deleted_at = data.deleted_at;

            });

        });

    };


    // ======================================
    // Save Access Token
    // ======================================

    const saveAccessKey = async (data) => {

        const saved = await Keychain.saveCredentials(
            data.id,
            data.access_token
        );

        if (!saved) {
            throw new Error('Could not save credentials securely.');
        }

    };


    // ======================================
    // Complete Login
    // ======================================

    const completeLogin = async (data) => {

        await saveUserData(data);

        await saveAccessKey(data);

        await displayLocalNotification({
            title: 'Login Successful',
            body: `Welcome back, ${data.first_name} ${data.last_name}`,
            channelId: 'general',
            data: {
                type: 'login_success',
                userId: data.id,
            },
        });

        posthog?.identify(data.id, {
            email: data.email,
            name: `${data.first_name} ${data.last_name}`,
        });

        // Clear old user-specific cached data.
        queryClient.clear();

        // Navigate based on user role.
        if (data.role === 'student') {
            navigation.navigate('Student-Dashboard');

        } else if (data.role === 'teacher') {
            navigation.navigate('Teacher-Dashboard');

        } else if (data.role === 'admin') {
            navigation.navigate('Student-Dashboard');
        }

        return data;
    };


    // ======================================
    // Password Login
    // ======================================

    const passwordLoginMutation = useMutation({

        mutationFn: async ({ email, password }) => {

            if (!email.trim()) {
                throw new Error('Email is required.');
            }

            if (!password) {
                throw new Error('Password is required.');
            }

            const response = await fetch(
                `${Config.API_URL}/user/login`,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },

                    body: JSON.stringify({
                        email: email.trim(),
                        password,
                    }),
                }
            );

            let data;

            try {
                data = await response.json();
            } catch {
                throw new Error(
                    'Invalid response received from the server.'
                );
            }

            if (!response.ok) {
                throw new Error(
                    data.message || 'Login failed. Please try again.'
                );
            }

            return data;
        },

        onSuccess: async (data) => {
            await completeLogin(data);
        },

    });


    // ======================================
    // Google Login
    // ======================================

    const googleLoginMutation = useMutation({

        mutationFn: async () => {

            const userCredential = await signInWithGoogle();

            if (!userCredential) {
                throw new Error('Google authentication was cancelled.');
            }

            return await authenticateSocial(
                userCredential,
                '/auth/google'
            );

        },

        onSuccess: async (data) => {
            await completeLogin(data);
        },

        onError: (error) => {

            if (
                error.code ===
                'auth/account-exists-with-different-credential'
            ) {
                error.message =
                    'An account with this email already exists. ' +
                    'Please sign in using your original provider.';
            }

        },

    });


    // ======================================
    // Microsoft Login
    // ======================================

    const microsoftLoginMutation = useMutation({

        mutationFn: async () => {

            const userCredential = await signInWithMicrosoft();

            if (!userCredential) {
                throw new Error('Microsoft authentication was cancelled.');
            }

            return await authenticateSocial(
                userCredential,
                '/auth/microsoft'
            );

        },

        onSuccess: async (data) => {
            await completeLogin(data);
        },

        onError: (error) => {

            if (
                error.code ===
                'auth/account-exists-with-different-credential'
            ) {
                error.message =
                    'An account with this email already exists. ' +
                    'Please sign in using your original provider.';
            }

        },

    });


    // ======================================
    // Social Authentication
    // ======================================

    const authenticateSocial = async (
        userCredential,
        endpoint
    ) => {

        const firebaseToken =
            await userCredential.user.getIdToken();

        const response = await fetch(
            `${Config.API_URL}${endpoint}`,
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${firebaseToken}`,
                },
            }
        );

        let data;

        try {
            data = await response.json();
        } catch {
            throw new Error(
                'Invalid response received from the server.'
            );
        }

        if (!response.ok) {
            throw new Error(
                data.message || 'Authentication failed.'
            );
        }

        return data;
    };


    // ======================================
    // Connect Microsoft Account
    // ======================================

    const connectMicrosoftMutation = useMutation({

        mutationFn: async () => {

            const result = await connectMicrosoftAccount();

            if (
                result.user.providerData.some(
                    provider => provider.providerId === 'microsoft.com'
                )
            ) {
                return result;
            }

            throw new Error('Microsoft account connection failed.');

        },

        onSuccess: async () => {

            await displayLocalNotification({
                title: 'Account Connected',
                body: 'Your Microsoft account has been connected successfully.',
                channelId: 'general',
                data: {
                    type: 'account_linked',
                    provider: 'microsoft.com',
                },
            });

        },

    });


    // ======================================
    // Return Controller
    // ======================================

    return {

        // Password
        passwordLogin: passwordLoginMutation.mutateAsync,
        isPasswordLoggingIn: passwordLoginMutation.isPending,
        passwordLoginError: passwordLoginMutation.error,

        // Google
        googleLogin: googleLoginMutation.mutateAsync,
        isGoogleLoggingIn: googleLoginMutation.isPending,
        googleLoginError: googleLoginMutation.error,

        // Microsoft
        microsoftLogin: microsoftLoginMutation.mutateAsync,
        isMicrosoftLoggingIn: microsoftLoginMutation.isPending,
        microsoftLoginError: microsoftLoginMutation.error,

        // Connect Microsoft
        connectMicrosoft: connectMicrosoftMutation.mutateAsync,
        isConnectingMicrosoft: connectMicrosoftMutation.isPending,
        connectMicrosoftError: connectMicrosoftMutation.error,

    };

};