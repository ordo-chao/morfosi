import notifee, {
  AndroidImportance,
  TimestampTrigger,
  TriggerType,
  AndroidStyle
} from '@notifee/react-native';

import { CHANNELS } from './channels';

export const displayLocalNotification = async ({
  title,
  body,
  channelId = CHANNELS.GENERAL,
  data = {},
}) => {
  try {
    return await notifee.displayNotification({
      title,
      body,
      data,

      android: {
        channelId,
          smallIcon: 'ic_launcher',
          color: '#6C63FF',
        importance: AndroidImportance.DEFAULT,

        pressAction: {
          id: 'default',
        },
      },
    });
  } catch (error) {
    console.error(
      '[Notifications] Display error:',
      error,
    );

    throw error;
  }
};

export const scheduleLocalNotification = async ({
  id,
  title,
  body,
  date,
  channelId = CHANNELS.REMINDERS,
  data = {},
}) => {
  try {
    const timestamp =
      date instanceof Date ? date.getTime() : new Date(date).getTime();

    if (!Number.isFinite(timestamp) || timestamp <= Date.now()) {
      throw new Error('Notification date must be in the future.');
    }

    const trigger = {
      type: TriggerType.TIMESTAMP,
      timestamp,
    };

    return await notifee.createTriggerNotification(
      {
        id,
        title,
        body,
        data,

        android: {
          channelId,
                    smallIcon: 'ic_launcher',
          color: '#6C63FF',
          importance: AndroidImportance.HIGH,

          pressAction: {
            id: 'default',
          },
        },
      },
      trigger,
    );
  } catch (error) {
    console.error(
      '[Notifications] Scheduling error:',
      error,
    );

    throw error;
  }
};

export const cancelScheduledNotification = async (id) => {
  return notifee.cancelTriggerNotification(id);
};

export const cancelAllScheduledNotifications = async () => {
  return notifee.cancelAllNotifications();
};

export const getScheduledNotifications = async () => {
  return notifee.getTriggerNotifications();
};

export const displayImageNotification = async ({
  title,
  body,
  imageUrl,
  channelId = 'general',
  data = {},
}) => {
  try {
    await notifee.displayNotification({
      title,
      body,
      data,

      android: {
        channelId,
        smallIcon: 'ic_launcher',
        color: '#6C63FF',

        style: {
          type: AndroidStyle.BIGPICTURE,
          picture: imageUrl,
        },

        largeIcon: imageUrl,

        pressAction: {
          id: 'default',
        },
      },
    });
  } catch (error) {
    console.error('[Notifications] Image notification error:', error);
    throw error;
  }
};

export const displayActionNotification = async ({
  title,
  body,
  channelId = 'general',
  data = {},
}) => {
  try {
    await notifee.displayNotification({
      title,
      body,
      data,

      android: {
        channelId,
        smallIcon: 'ic_launcher',
        color: '#6C63FF',

        pressAction: {
          id: 'default',
        },

        actions: [
          {
            title: 'Accept',
            pressAction: {
              id: 'accept',
            },
          },
          {
            title: 'Decline',
            pressAction: {
              id: 'decline',
            },
          },
        ],
      },
    });
  } catch (error) {
    console.error('[Notifications] Action notification error:', error);
    throw error;
  }
};
