import React, { useState, useRef } from 'react';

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


export default function EnterOtp({ route, navigation }) {

    const { email } = route.params;

    const [otpArray, setOtpArray] = useState([
        '', '', '', '', '', '',
    ]);

    const firstInputRef = useRef(null);
    const secondInputRef = useRef(null);
    const thirdInputRef = useRef(null);
    const fourthInputRef = useRef(null);
    const fifthInputRef = useRef(null);
    const sixthInputRef = useRef(null);

    const refsArray = [
        firstInputRef,
        secondInputRef,
        thirdInputRef,
        fourthInputRef,
        fifthInputRef,
        sixthInputRef,
    ];

    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const { showAlert } = useAlert();

    const {
        verifyPasswordResetCode,
        isVerifyingCode,
    } = usePasswordResetController(navigation);


    // ======================================
    // Handle OTP Input
    // ======================================

    const handleTextChange = (text, index) => {

        const digit = text.replace(/[^0-9]/g, '').slice(-1);

        const newOtpArray = [...otpArray];

        newOtpArray[index] = digit;

        setOtpArray(newOtpArray);

        if (digit && index < 5) {
            refsArray[index + 1].current?.focus();
        }

    };


    // ======================================
    // Handle Backspace
    // ======================================

    const handleKeyPress = (event, index) => {

        if (
            event.nativeEvent.key === 'Backspace' &&
            otpArray[index] === '' &&
            index > 0
        ) {

            refsArray[index - 1].current?.focus();

        }

    };


    // ======================================
    // Verify OTP
    // ======================================

    const handleSubmitOtp = async () => {

        const finalOtpString = otpArray.join('');

        try {

            await verifyPasswordResetCode({
                code: finalOtpString,
                email,
            });

        } catch (error) {

            showAlert({
                type: 'error',
                variant: 'popup',
                title: 'Verification Failed',
                message: error.message || 'Invalid verification code.',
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
                        [ AUTH / VERIFY CODE ]
                    </Text>

                    <Text style={styles.title}>
                        ENTER{'\n'}CODE
                    </Text>

                    <Text style={styles.subtitle}>

                        A 6-digit code has been sent to{' '}

                        <Text style={styles.subtitleStrong}>
                            {email}
                        </Text>

                        . It expires in 10 minutes.

                    </Text>


                    <View style={styles.inputContainer}>

                        <Text style={styles.label}>
                            // ONE-TIME CODE
                        </Text>


                        <View style={styles.otpGridContainer}>

                            {otpArray.map((digit, index) => (

                                <TextInput
                                    key={index}
                                    ref={refsArray[index]}
                                    style={[
                                        styles.otpInputBox,
                                        digit !== '' &&
                                            styles.otpInputBoxFilled,
                                    ]}
                                    keyboardType="number-pad"
                                    maxLength={1}
                                    value={digit}
                                    placeholder="–"
                                    placeholderTextColor={colors.fgFaint}
                                    textAlign="center"
                                    editable={!isVerifyingCode}
                                    onChangeText={(text) =>
                                        handleTextChange(text, index)
                                    }
                                    onKeyPress={(event) =>
                                        handleKeyPress(event, index)
                                    }
                                />

                            ))}

                        </View>

                    </View>


                    <TouchableOpacity
                        style={[
                            styles.button,
                            isVerifyingCode && { opacity: 0.7 },
                        ]}
                        onPress={handleSubmitOtp}
                        disabled={isVerifyingCode}
                    >

                        {isVerifyingCode ? (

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
                                    VERIFYING...
                                </Text>

                            </View>

                        ) : (

                            <Text style={styles.buttonText}>
                                VERIFY CODE →
                            </Text>

                        )}

                    </TouchableOpacity>


                    <Text style={styles.registerText}>

                        Didn't receive it?{' '}

                        <Text
                            style={styles.registerLink}
                            onPress={() => navigation.navigate('SendEmail')}
                        >
                            Resend
                        </Text>

                    </Text>

                </View>

            </ScrollView>

        </View>

    );

}