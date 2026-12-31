import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { makeStyles } from './css.js';

import { usePostHog } from 'posthog-react-native';

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/themeContext.jsx';
import { useAlert } from '../../components/alerts/index.jsx';

import { useAuthController } from './controller.js';

export default function Login({ navigation }) {

  // ==========================================
  // Local State
  // ==========================================

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);

  // ==========================================
  // Hooks
  // ==========================================

  const { showAlert } = useAlert();

  const posthog = usePostHog();

  const { colors } = useTheme();

  const styles = makeStyles(colors);

  // ==========================================
  // Authentication Controller
  // ==========================================

  const {
    passwordLogin,
    googleLogin,
    microsoftLogin,

    isPasswordLoggingIn,
    isGoogleLoggingIn,
    isMicrosoftLoggingIn,

  } = useAuthController(navigation, posthog);

  // Prevent simultaneous authentication attempts.
  const isLoading =
    isPasswordLoggingIn ||
    isGoogleLoggingIn ||
    isMicrosoftLoggingIn;


  // ==========================================
  // Password Login
  // ==========================================

  const handleLogin = async () => {

    posthog.capture('button_pressed', {
      button_name: 'signin with password',
    });

    if (isLoading) return;

    try {

      await passwordLogin({
        email,
        password,
      });

    } catch (error) {

      showAlert({
        type: 'error',
        variant: 'popup',
        title: 'Login Failed',
        message:
          error.message ||
          'Something went wrong. Please try again.',
      });

    }

  };


  // ==========================================
  // Google Login
  // ==========================================

  const handleLoginWithGoogle = async () => {

    posthog.capture('button_pressed', {
      button_name: 'signin with google',
    });

    if (isLoading) return;

    try {

      await googleLogin();

    } catch (error) {

      showAlert({
        type: 'error',
        variant: 'popup',
        title: 'Login Failed',
        message:
          error.message ||
          'Something went wrong. Please try again.',
      });

    }

  };


  // ==========================================
  // Microsoft Login
  // ==========================================

  const handleLoginWithMicrosoft = async () => {

    posthog.capture('button_pressed', {
      button_name: 'signin with microsoft',
    });

    if (isLoading) return;

    try {

      await microsoftLogin();

    } catch (error) {

      showAlert({
        type: 'error',
        variant: 'popup',
        title: 'Login Failed',
        message:
          error.message ||
          'Something went wrong. Please try again.',
      });

    }

  };


  // ==========================================
  // UI
  // ==========================================

  return (

    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={styles.inner}>

          <Text style={styles.labelBar}>
            [ AUTH / SIGN IN ]
          </Text>

          <Text style={styles.title}>
            WELCOME
          </Text>

          <Text style={styles.subtitle}>
            Sign in to continue. New here? Create an account below.
          </Text>


          <View style={styles.inputContainer}>

            {/* EMAIL */}

            <Text style={styles.label}>
              // EMAIL
            </Text>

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


            {/* PASSWORD */}

            <Text style={styles.label}>
              // PASSWORD
            </Text>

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
                onPress={() =>
                  setIsPasswordHidden(previous => !previous)
                }
                disabled={isLoading}
                accessibilityLabel={
                  isPasswordHidden
                    ? 'Show password'
                    : 'Hide password'
                }
              >

                <Ionicons
                  name={
                    isPasswordHidden
                      ? 'eye-off-outline'
                      : 'eye-outline'
                  }
                  size={18}
                  color={colors.fgMuted}
                />

              </TouchableOpacity>

            </View>


            {/* FORGOT PASSWORD */}

            <TouchableOpacity
              onPress={() => navigation.navigate('SendEmail')}
              disabled={isLoading}
            >

              <Text style={styles.forgotPassword}>
                FORGOT PASSWORD?
              </Text>

            </TouchableOpacity>


            {/* PASSWORD LOGIN BUTTON */}

            <TouchableOpacity
              style={[
                styles.button,
                isPasswordLoggingIn && { opacity: 0.7 },
              ]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >

              {isPasswordLoggingIn ? (

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >

                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />

                  <Text
                    style={[
                      styles.buttonText,
                      { marginLeft: 10 },
                    ]}
                  >
                    SIGNING IN...
                  </Text>

                </View>

              ) : (

                <Text style={styles.buttonText}>
                  SIGN IN →
                </Text>

              )}

            </TouchableOpacity>


            {/* DIVIDER */}

            <View style={styles.dividerRow}>

              <View style={styles.dividerLine} />

              <Text style={styles.orText}>
                OR
              </Text>

              <View style={styles.dividerLine} />

            </View>


            {/* SOCIAL LOGIN */}

            <View style={styles.continueContainer}>

              {/* GOOGLE */}

              <TouchableOpacity
                style={[
                  styles.continue,
                  isGoogleLoggingIn && { opacity: 0.7 },
                ]}
                onPress={handleLoginWithGoogle}
                disabled={isLoading}
                activeOpacity={0.8}
              >

                {isGoogleLoggingIn ? (

                  <ActivityIndicator
                    size="small"
                    color={colors.fg}
                    style={styles.socialIcon}
                  />

                ) : (

                  <FontAwesome
                    name="google"
                    size={16}
                    color={colors.fg}
                    style={styles.socialIcon}
                  />

                )}

                <Text style={styles.continueText}>
                  {isGoogleLoggingIn
                    ? 'SIGNING IN...'
                    : 'CONTINUE WITH GOOGLE'}
                </Text>

              </TouchableOpacity>


              {/* MICROSOFT */}

              <TouchableOpacity
                style={[
                  styles.continue,
                  isMicrosoftLoggingIn && { opacity: 0.7 },
                ]}
                onPress={handleLoginWithMicrosoft}
                disabled={isLoading}
                activeOpacity={0.8}
              >

                {isMicrosoftLoggingIn ? (

                  <ActivityIndicator
                    size="small"
                    color={colors.fg}
                    style={styles.socialIcon}
                  />

                ) : (

                  <Ionicons
                    name="logo-microsoft"
                    size={16}
                    color={colors.fg}
                    style={styles.socialIcon}
                  />

                )}

                <Text style={styles.continueText}>
                  {isMicrosoftLoggingIn
                    ? 'SIGNING IN...'
                    : 'CONTINUE WITH MICROSOFT'}
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        </View>

      </ScrollView>

    </View>

  );

}