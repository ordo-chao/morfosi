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
  await GoogleSignin.hasPlayServices({
    showPlayServicesUpdateDialog: true,
  });

  const googleResponse = await GoogleSignin.signIn();

  if (googleResponse.type !== 'success') {
    return null;
  }

  const idToken = googleResponse.data?.idToken;

  if (!idToken) {
    throw new Error('Google ID token was not returned.');
  }

  const googleCredential = GoogleAuthProvider.credential(idToken);

  return await signInWithCredential(
    getAuth(),
    googleCredential
  );
};