import Config from 'react-native-config';
import PostHog from 'posthog-react-native';

export const posthog = new PostHog(
  Config.POSTHOG_API_KEY,
  {
    host: Config.POSTHOG_HOST,

    // Session Replay
    enableSessionReplay: true,
    

    // Screen tracking is handled manually in Navigator
    captureScreens: true,

    // Session Replay configuration
    sessionReplayConfig: {
      maskAllTextInputs: true,
      maskAllImages: true,

      screenshotScale: 0.5,
      screenshotColorMode: "RGB_565",
      screenshotCompressionQuality: 30,
      captureTouches: true,
      captureLog: true,
      captureNetworkTelemetry: true,

      throttleDelayMs: 1000,

      sampleRate: 1.0,
    },
  }
);