import notifee, {
  AndroidImportance,
} from '@notifee/react-native';

export const CHANNELS = {
  GENERAL: 'general',
  REMINDERS: 'reminders',
  UPDATES: 'updates',
};

export const createNotificationChannels = async () => {
  try {
    await notifee.createChannels([
      {
        id: CHANNELS.GENERAL,
        name: 'General Notifications',
        description: 'General application notifications',
        importance: AndroidImportance.DEFAULT,
      },
      {
        id: CHANNELS.REMINDERS,
        name: 'Reminders',
        description: 'Scheduled reminders',
        importance: AndroidImportance.HIGH,
      },
      {
        id: CHANNELS.UPDATES,
        name: 'Application Updates',
        description: 'Important application updates',
        importance: AndroidImportance.DEFAULT,
      },
    ]);

  } catch (error) {
    console.error(
      '[Notifications] Channel creation error:',
      error,
    );
  }
};