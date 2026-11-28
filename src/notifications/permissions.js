import notifee, {
  AuthorizationStatus,
} from '@notifee/react-native';

export const requestNotificationPermission = async () => {
  try {
    const settings = await notifee.requestPermission();

    const isAuthorized =
      settings.authorizationStatus === AuthorizationStatus.AUTHORIZED ||
      settings.authorizationStatus === AuthorizationStatus.PROVISIONAL;

    return isAuthorized;
  } catch (error) {
    console.error(
      '[Notifications] Permission error:',
      error,
    );

    return false;
  }
};

export const getNotificationPermission = async () => {
  try {
    const settings = await notifee.getNotificationSettings();

    return settings.authorizationStatus;
  } catch (error) {
    console.error(
      '[Notifications] Settings error:',
      error,
    );

    return AuthorizationStatus.NOT_DETERMINED;
  }
};