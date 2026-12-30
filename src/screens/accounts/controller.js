import {
    connectMicrosoftAccount,
} from '../../services/microsoftAuth.service.js';

import {
    displayLocalNotification,
} from '../../notifications';

export const connectMicrosoftController = async () => {

    try {

        const result = await connectMicrosoftAccount();

        await displayLocalNotification({
            title: 'Account Connected',
            body: 'Your Microsoft account has been connected successfully.',
            channelId: 'general',
            data: {
                type: 'account_linked',
                provider: 'microsoft.com',
            },
        });

        return result;

    } catch (error) {

        console.error('Microsoft Connection Error:', error);

        if (error.code === 'auth/credential-already-in-use') {
            throw new Error(
                'This Microsoft account is already connected to another account.'
            );
        }

        if (error.code === 'auth/provider-already-linked') {
            throw new Error(
                'Microsoft is already connected to your account.'
            );
        }

        throw error;
    }
};