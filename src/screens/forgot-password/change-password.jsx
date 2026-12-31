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

import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/themeContext.jsx';
import { useAlert } from '../../components/alerts/index.jsx';

import { usePasswordResetController } from './controller.js';


export default function ChangePassword({ route, navigation }) {

  const { resetToken } = route.params || {};

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);

  const { colors } = useTheme();
  const styles = makeStyles(colors);

  const { showAlert } = useAlert();

  const {
    updatePassword,
    isUpdatingPassword,
  } = usePasswordResetController(navigation);


  // ======================================
  // Update Password
  // ======================================

  const handleUpdatePassword = async () => {

    try {

      await updatePassword({
        token: resetToken,
        password,
        confirmPassword,
      });

    } catch (error) {

      showAlert({
        type: 'error',
        variant: 'popup',
        title: 'Password Update Failed',
        message: error.message || 'Unable to update password.',
      });

    }

  };


  return (

    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={styles.inner}>

          <Text style={styles.labelBar}>
            [ AUTH / NEW PASSWORD ]
          </Text>

          <Text style={styles.title}>
            NEW{'\n'}PASSWORD
          </Text>

          <Text style={styles.subtitle}>
            Choose a password that meets the requirements below.
            You will be redirected to sign in once it is saved.
          </Text>


          <View style={styles.inputContainer}>


            {/* PASSWORD */}

            <Text style={styles.label}>
                            // PASSWORD
            </Text>

            <View style={styles.passwordWrapper}>

              <TextInput
                style={styles.passwordInput}
                placeholder="Create a password"
                placeholderTextColor={colors.placeholder}
                textContentType="newPassword"
                autoComplete="new-password"
                importantForAutofill="yes"
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry={isPasswordHidden}
                value={password}
                onChangeText={setPassword}
                editable={!isUpdatingPassword}
              />

              <TouchableOpacity
                style={styles.eyeIconContainer}
                onPress={() =>
                  setIsPasswordHidden(previous => !previous)
                }
                disabled={isUpdatingPassword}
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


            <Text style={styles.hint}>
              Min 8 chars · upper + lower · digit · special
            </Text>


            {/* CONFIRM PASSWORD */}

            <Text style={styles.label}>
                            // CONFIRM PASSWORD
            </Text>

            <View style={styles.passwordWrapper}>

              <TextInput
                style={styles.passwordInput}
                placeholder="Confirm password"
                placeholderTextColor={colors.placeholder}
                textContentType="newPassword"
                autoComplete="new-password"
                importantForAutofill="yes"
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry={isConfirmPasswordHidden}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                editable={!isUpdatingPassword}
              />

              <TouchableOpacity
                style={styles.eyeIconContainer}
                onPress={() =>
                  setIsConfirmPasswordHidden(previous => !previous)
                }
                disabled={isUpdatingPassword}
                accessibilityLabel={
                  isConfirmPasswordHidden
                    ? 'Show password'
                    : 'Hide password'
                }
              >

                <Ionicons
                  name={
                    isConfirmPasswordHidden
                      ? 'eye-off-outline'
                      : 'eye-outline'
                  }
                  size={18}
                  color={colors.fgMuted}
                />

              </TouchableOpacity>

            </View>

          </View>


          {/* SAVE PASSWORD */}

          <TouchableOpacity
            style={[
              styles.button,
              isUpdatingPassword && { opacity: 0.7 },
            ]}
            onPress={handleUpdatePassword}
            disabled={isUpdatingPassword}
          >

            {isUpdatingPassword ? (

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
                  UPDATING PASSWORD...
                </Text>

              </View>

            ) : (

              <Text style={styles.buttonText}>
                SAVE & SIGN IN →
              </Text>

            )}

          </TouchableOpacity>

        </View>

      </ScrollView>

    </View>

  );

}