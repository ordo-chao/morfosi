import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Config from 'react-native-config';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithCredential,
} from '@react-native-firebase/auth';

GoogleSignin.configure({
  webClientId: Config.WEB_CLIENT_ID,
  offlineAccess: false,
});

export const signInWithGoogle = async () => {
  try {
    await GoogleSignin.hasPlayServices({
      showPlayServicesUpdateDialog: true,
    });

    const response = await GoogleSignin.signIn();

    if (response.type !== 'success') {
      return null;
    }

    const idToken = response.data?.idToken;

    if (!idToken) {
      throw new Error('Google ID token was not returned.');
    }

    const googleCredential =
      GoogleAuthProvider.credential(idToken);

    const userCredential = await signInWithCredential(
      getAuth(),
      googleCredential
    );

    return userCredential.user;

  } catch (error) {
    throw error;
  }
};