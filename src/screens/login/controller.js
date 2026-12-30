import Config from 'react-native-config';
import { isInternetConnected } from '../../network/index.js';
import { Keychain } from '../../storage';
import { database } from '../../database';
import { displayLocalNotification } from '../../notifications';
import { signInWithGoogle } from '../../services/googleAuth.service.js'
import {
    signInWithMicrosoft,
    connectMicrosoftAccount,
} from '../../services/microsoftAuth.service.js';

// Logs in the user 
export const passwordloginController = async (email, password, navigation, showAlert , posthog) => {


  if (!email.trim()) {
    throw new Error('Email are required.');
  }else if(!password){
        throw new Error('Password are required.');
  }

  // Check internet connectivity
  const connected = await isInternetConnected();

  if (!connected) {
    throw new Error(
      'No internet connection. Please check your connection and try again.'
    );
  }

  // Send login request
  const response = await fetch(`${Config.API_URL}/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  });

  // Parse response safely
  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error('Invalid response received from the server.');
  }

  // Handle unsuccessful requests
  if (!response.ok) {
    throw new Error(
      data.message || 'Login failed. Please try again.'
    );
  }


  await save_user_data(data);

  // Save authentication credentials securely
  await save_access_key(data);

  // Login notification
  await displayLocalNotification({
    title: 'Login Successful',
    body: `Welcome back, ${data.first_name} ${data.last_name}`,
    channelId: 'general',
    data: {
      type: 'login_success',
      userId: data.id,
    },
  });

  posthog.identify(data.id, { email: data.email , name: `${data.first_name} ${data.last_name}` })
  
  if (data.role === 'student') {
    navigation.navigate('Student-Dashboard');
  } else {
    navigation.navigate('Student-Dashboard');
  }

};

// Google Login
export const googleLoginController = async (navigation , posthog) => {
    try {
        const userCredential = await signInWithGoogle();

        if (!userCredential) {
            return;
        }

        await completeSocialLogin(
            userCredential,
            navigation,
            '/auth/google',
            posthog
        );

    } catch (error) {
              if (
            error.code ===
            'auth/account-exists-with-different-credential'
        ) {
            throw new Error(
                'An account with this email already exists. ' +
                'Please sign in using the provider you initially signed in first, then connect Google ' +
                'from your Account Settings.'
            );
        }
        console.error('Google Login Error:', error);
        throw error;
    }
};


// Microsoft Login
export const microsoftLoginController = async (navigation , posthog) => {
    try {
        const userCredential = await signInWithMicrosoft();

        if (!userCredential) {
            return;
        }

        await completeSocialLogin(
            userCredential,
            navigation,
            '/auth/microsoft',
            posthog
        );

    } catch (error) {

        if (
            error.code ===
            'auth/account-exists-with-different-credential'
        ) {
            throw new Error(
                'An account with this email already exists. ' +
                'Please sign in using the provider you initially signed in first, then connect Microsoft ' +
                'from your Account Settings.'
            );
        }

        console.error('Microsoft Login Error:', error);
        throw error;
    }
};

// Handles successful social authentication.
const completeSocialLogin = async (    userCredential,
    navigation,
    endpoint , posthog) => {

    if (!userCredential) {
        return;
    }

    const firebaseToken = await userCredential.user.getIdToken();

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
        throw new Error('Invalid response received from the server.');
    }

    if (!response.ok) {
        throw new Error(
            data.message || 'Authentication failed.'
        );
    }

    await save_user_data(data);
    await save_access_key(data);

    await displayLocalNotification({
        title: 'Login Successful',
        body: `Welcome back, ${data.first_name} ${data.last_name}`,
        channelId: 'general',
        data: {
            type: 'login_success',
            userId: data.id,
        },
    });

      posthog.identify(data.id, { email: data.email , name: `${data.first_name} ${data.last_name}` })

    if (data.role === 'student') {
        navigation.navigate('Student-Dashboard');
    } else if (data.role === 'teacher') {
        navigation.navigate('Teacher-Dashboard');
    } else if (data.role === 'admin') {
        navigation.navigate('Student-Dashboard');
    }
};

// Saves the data to the backend
export const save_user_data = async (data) => {
  try {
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
  } catch (error) {
    console.error('Failed to create user:', error);
    throw error;
  }
};

// Saves the access key 
export const save_access_key = async (data) => {
  try {
    const saved = await Keychain.saveCredentials(
      data.id,
      data.access_token
    );

    if (!saved) {
      throw new Error('Could not save credentials securely.');
    }
  } catch (error) {
    console.error('Credential storage failed:', error);
    throw error;
  }
};


export const connectMicrosoftController = async () => {
    try {
        const result = await connectMicrosoftAccount();

        const linkedProviders = result.user.providerData.map(
            provider => provider.providerId
        );

        console.log('Connected providers:', linkedProviders);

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

        throw error;
    }
};