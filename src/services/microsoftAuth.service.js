import {
    OAuthProvider,
    getAuth,
    signInWithPopup,
    linkWithPopup,
} from '@react-native-firebase/auth';

const createMicrosoftProvider = () => {
    const provider = new OAuthProvider('microsoft.com');

    provider.addScope('offline_access');

    provider.setCustomParameters({
        prompt: 'select_account',
    });

    return provider;
};

/**
 * 1. Sign in using an already linked Microsoft account.
 */
export const signInWithMicrosoft = async () => {
    try {
        const auth = getAuth();

        const provider = createMicrosoftProvider();

        const result = await signInWithPopup(
            auth,
            provider
        );

        return result;

    } catch (error) {
        console.error('Microsoft Sign-In Error:', error);
        throw error;
    }
};

/**
 * 2. Connect Microsoft to the currently authenticated Firebase account.
 */
export const connectMicrosoftAccount = async () => {
    try {
        const auth = getAuth();

        const user = auth.currentUser;

        if (!user) {
            throw new Error(
                'You must be logged in before connecting Microsoft.'
            );
        }

        // Check whether Microsoft is already connected.
        const microsoftAlreadyLinked = user.providerData.some(
            provider => provider.providerId === 'microsoft.com'
        );

        if (microsoftAlreadyLinked) {
            throw new Error(
                'Your Microsoft account is already connected.'
            );
        }

        const provider = createMicrosoftProvider();

        const result = await linkWithPopup(
            user,
            provider
        );

        return result;

    } catch (error) {
        console.error('Microsoft Account Linking Error:', error);
        throw error;
    }
};