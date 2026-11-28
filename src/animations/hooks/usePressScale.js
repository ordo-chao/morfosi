import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

export const usePressScale = (scale = 0.96) => {
  const progress = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: progress.value }],
  }));

  const onPressIn = () => {
    progress.value = withSpring(scale);
  };

  const onPressOut = () => {
    progress.value = withSpring(1);
  };

  return {
    animatedStyle,
    onPressIn,
    onPressOut,
  };
};