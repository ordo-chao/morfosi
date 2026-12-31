import Config from 'react-native-config';

import {
    useMutation,
} from '@tanstack/react-query';

import { displayLocalNotification } from '../../notifications';

// ==========================================
// API Helper
// ==========================================

const passwordResetRequest = async (endpoint, payload) => {

    const response = await fetch(
        `${Config.API_URL}${endpoint}`,
        {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },

            body: JSON.stringify(payload),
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
            data.message || 'Something went wrong. Please try again.'
        );
    }

    return data;
};


// ==========================================
// Password Reset Controller
// ==========================================

export const usePasswordResetController = (navigation) => {


    // ======================================
    // 1. Send Password Reset Code
    // ======================================

    const sendCodeMutation = useMutation({

        mutationFn: async (email) => {

            if (!email?.trim()) {
                throw new Error('Email is required.');
            }

            return await passwordResetRequest(
                '/password/code',
                {
                    email: email.trim(),
                }
            );

        },

        onSuccess: (data, email) => {

            navigation.navigate('EnterOtp', {
                email: email.trim(),
            });

        },

    });


    // ======================================
    // 2. Verify Password Reset Code
    // ======================================

    const verifyCodeMutation = useMutation({

        mutationFn: async ({ code }) => {

            if (!code || code.length !== 6) {
                throw new Error(
                    'Please enter the complete 6-digit verification code.'
                );
            }

            const data = await passwordResetRequest(
                '/password/verify',
                {
                    code,
                }
            );

            if (!data.token) {
                throw new Error(
                    'Verification succeeded but no reset token was returned.'
                );
            }

            return data;

        },

        onSuccess: (data, variables) => {

            navigation.navigate('ChangePassword', {
                email: variables.email,
                resetToken: data.token,
            });

        },

    });


    // ======================================
    // 3. Update Password
    // ======================================

    const updatePasswordMutation = useMutation({

        mutationFn: async ({
            token,
            password,
            confirmPassword,
        }) => {

            if (!token) {
                throw new Error(
                    'Password reset session has expired. Request a new code.'
                );
            }

            if (!password) {
                throw new Error('Password is required.');
            }

            if (password !== confirmPassword) {
                throw new Error('Passwords do not match.');
            }

            const passwordRegex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

            if (!passwordRegex.test(password)) {
                throw new Error(
                    'Password must contain at least 8 characters, uppercase, lowercase, a number and a special character.'
                );
            }

            return await passwordResetRequest(
                '/password/update',
                {
                    token,
                    password,
                }
            );

        },

        onSuccess: () => {

            displayLocalNotification({
                title: 'Password Changed',
                body: `Your password was changed successfully`,
                channelId: 'general',
                data: {
                    type: 'password_changed_success',
                },
            });

            navigation.reset({
                index: 0,
                routes: [
                    {
                        name: 'Login',
                    },
                ],
            });

        },

    });


    // ======================================
    // Return Controller
    // ======================================

    return {

        // Send code
        sendPasswordResetCode: sendCodeMutation.mutateAsync,
        isSendingCode: sendCodeMutation.isPending,
        sendCodeError: sendCodeMutation.error,

        // Verify code
        verifyPasswordResetCode: verifyCodeMutation.mutateAsync,
        isVerifyingCode: verifyCodeMutation.isPending,
        verifyCodeError: verifyCodeMutation.error,

        // Update password
        updatePassword: updatePasswordMutation.mutateAsync,
        isUpdatingPassword: updatePasswordMutation.isPending,
        updatePasswordError: updatePasswordMutation.error,

    };

};