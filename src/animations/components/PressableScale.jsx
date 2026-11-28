import React from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

import { usePressScale } from '../hooks/usePressScale';

const PressableScale = ({
  children,
  onPress,
  style,
  scale = 0.96,
  disabled = false,
}) => {
  const {
    animatedStyle,
    onPressIn,
    onPressOut,
  } = usePressScale(scale);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
    >
      <Animated.View
        style={[animatedStyle, style]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
};

export default PressableScale;