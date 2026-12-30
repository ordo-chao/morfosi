import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { makeStyles } from './css.js';
import { usePostHog } from 'posthog-react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../../theme/themeContext.jsx';
import { useAlert } from '../../components/alerts/index.jsx';

import { passwordloginController , googleLoginController , microsoftLoginController } from './controller.js';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { showAlert, confirm } = useAlert();

  const posthog = usePostHog();
  const { colors } = useTheme();
  const styles = makeStyles(colors);

  const handleLogin = async () => {
    posthog.capture('button_pressed', {
      button_name: 'signin with password',
    });

    if (isLoading) return;

    setIsLoading(true);

    try {
      // Authenticate through controller
      await passwordloginController(email, password, navigation , showAlert , posthog);

    } catch (error) {

      showAlert({
    type: 'error',
    variant: 'popup',
    title: 'Login Failed',
    message: error.message || 'Something went wrong. Please try again.',
})

    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginWithGoogle = async () => {
    posthog.capture('button_pressed', {
      button_name: 'signin with google',
    });

    if (isLoading) return;

    setIsLoading(true);

    try {
      // Authenticate through controller
      await googleLoginController(navigation , posthog)

    } catch (error) {
      showAlert({
    type: 'error',
    variant: 'popup',
    title: 'Login Failed',
    message: error.message || 'Something went wrong. Please try again.',
})
    } finally {
      setIsLoading(false);
    }
  };


    const handleLoginWithMicrosoft = async () => {
    posthog.capture('button_pressed', {
      button_name: 'signin with microsoft',
    });

    if (isLoading) return;

    setIsLoading(true);

    try {
      // Authenticate through controller
      await microsoftLoginController(navigation , posthog)

    } catch (error) {
      showAlert({
    type: 'error',
    variant: 'popup',
    title: 'Login Failed',
    message: error.message || 'Something went wrong. Please try again.',
})
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inner}>

          <Text style={styles.labelBar}>[ AUTH / SIGN IN ]</Text>

          <Text style={styles.title}>WELCOME</Text>

          <Text style={styles.subtitle}>
            Sign in to continue. New here? Create an account below.
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>// EMAIL</Text>

            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor={colors.placeholder}
              autoComplete="email"
              autoCapitalize="none"
              keyboardType="email-address"
              textContentType="emailAddress"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
            />

            <Text style={styles.label}>// PASSWORD</Text>

            <View style={styles.passwordWrapper}>
              <TextInput
                style={styles.passwordInput}
                placeholder="••••••••"
                placeholderTextColor={colors.placeholder}
                textContentType="password"
                autoCapitalize="none"
                secureTextEntry={isPasswordHidden}
                value={password}
                onChangeText={setPassword}
                editable={!isLoading}
              />

              <TouchableOpacity
                style={styles.eyeIconContainer}
                onPress={() => setIsPasswordHidden(!isPasswordHidden)}
                disabled={isLoading}
                accessibilityLabel={
                  isPasswordHidden ? 'Show password' : 'Hide password'
                }
              >
                <Ionicons
                  name={isPasswordHidden ? 'eye-off-outline' : 'eye-outline'}
                  size={18}
                  color={colors.fgMuted}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('SendEmail')}
              disabled={isLoading}
            >
              <Text style={styles.forgotPassword}>
                FORGOT PASSWORD?
              </Text>
            </TouchableOpacity>

            {/* LOGIN BUTTON */}
            <TouchableOpacity
              style={[
                styles.button,
                isLoading && { opacity: 0.7 },
              ]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />
                  <Text style={[
                    styles.buttonText,
                    { marginLeft: 10 },
                  ]}>
                    SIGNING IN...
                  </Text>
                </View>
              ) : (
                <Text style={styles.buttonText}>
                  SIGN IN →
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.continueContainer}>
              <TouchableOpacity
                style={styles.continue}
                onPress={handleLoginWithGoogle}
                disabled={isLoading}
              >
                <FontAwesome
                  name="google"
                  size={16}
                  color={colors.fg}
                  style={styles.socialIcon}
                />

                <Text style={styles.continueText}>
                  CONTINUE WITH GOOGLE
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.continue}
                onPress={handleLoginWithMicrosoft}
                disabled={isLoading}
              >
                <Ionicons
                  name="logo-microsoft"
                  size={16}
                  color={colors.fg}
                  style={styles.socialIcon}
                />

                <Text style={styles.continueText}>
                  CONTINUE WITH MICROSOFT
                </Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </ScrollView>
    </View>
  );
}