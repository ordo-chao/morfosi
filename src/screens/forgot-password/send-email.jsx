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

import { useTheme } from '../../theme/themeContext.jsx';
import { useAlert } from '../../components/alerts/index.jsx';

import { usePasswordResetController } from './controller.js';


export default function SendEmail({ navigation }) {

    const [email, setEmail] = useState('');

    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const { showAlert } = useAlert();

    const {
        sendPasswordResetCode,
        isSendingCode,
    } = usePasswordResetController(navigation);


    const handleSendCode = async () => {

        try {

            await sendPasswordResetCode(email);

        } catch (error) {

            showAlert({
                type: 'error',
                variant: 'popup',
                title: 'Request Failed',
                message: error.message || 'Unable to send verification code.',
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
                        [ AUTH / PASSWORD RESET ]
                    </Text>

                    <Text style={styles.title}>
                        FORGOT{'\n'}PASSWORD
                    </Text>

                    <Text style={styles.subtitle}>
                        Enter the email address associated with your account.
                        We will send you a 6-digit code to verify it is you.
                    </Text>


                    <View style={styles.inputContainer}>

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
                            editable={!isSendingCode}
                        />

                    </View>


                    <TouchableOpacity
                        style={[
                            styles.button,
                            isSendingCode && { opacity: 0.7 },
                        ]}
                        onPress={handleSendCode}
                        disabled={isSendingCode}
                    >

                        {isSendingCode ? (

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
                                    SENDING CODE...
                                </Text>

                            </View>

                        ) : (

                            <Text style={styles.buttonText}>
                                SEND CODE →
                            </Text>

                        )}

                    </TouchableOpacity>


                    <Text style={styles.registerText}>

                        Remembered it?{' '}

                        <Text
                            style={styles.registerLink}
                            onPress={() => navigation.goBack()}
                        >
                            go back
                        </Text>

                    </Text>

                </View>

            </ScrollView>

        </View>

    );

}