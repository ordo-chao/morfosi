import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Alert,
    ActivityIndicator,
} from 'react-native';

import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { getAuth } from '@react-native-firebase/auth';

import { useTheme } from '../../theme/themeContext.jsx';
import { usePostHog } from 'posthog-react-native';

import { makeStyles } from './css.js';

import {
    connectMicrosoftController,
} from './controller.js';
import Layout from '../../layout.jsx';

export default function ConnectedAccounts({ navigation }) {

    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const posthog = usePostHog();

    const [providers, setProviders] = useState([]);
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const loadConnectedAccounts = () => {

        const user = getAuth().currentUser;

        if (!user) {
            Alert.alert(
                'Authentication Required',
                'Please sign in again to manage your accounts.'
            );
            return;
        }

        setEmail(user.email || '');

        const connectedProviders = user.providerData.map(
            provider => provider.providerId
        );

        setProviders(connectedProviders);
    };

    useEffect(() => {
        loadConnectedAccounts();
    }, []);

    const isGoogleConnected = providers.includes('google.com');

    const isMicrosoftConnected = providers.includes('microsoft.com');

    const handleConnectMicrosoft = async () => {

        if (isLoading || isMicrosoftConnected) return;

        posthog.capture('button_pressed', {
            button_name: 'connect microsoft account',
        });

        setIsLoading(true);

        try {

            await connectMicrosoftController();

            loadConnectedAccounts();

            Alert.alert(
                'Account Connected',
                'Your Microsoft account has been connected successfully.'
            );

        } catch (error) {

            Alert.alert(
                'Connection Failed',
                error.message || 'Unable to connect your Microsoft account.'
            );

        } finally {
            setIsLoading(false);
        }
    };

    return (
      <Layout>
        <View style={styles.container}>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >

                <View style={styles.inner}>

                    <Text style={styles.labelBar}>
                        [ ACCOUNT / SECURITY ]
                    </Text>

                    <Text style={styles.title}>
                        CONNECTED ACCOUNTS
                    </Text>

                    <Text style={styles.subtitle}>
                        Manage the accounts you use to access Paideia.
                        Connect multiple providers to one Paideia account.
                    </Text>

                    {/* ACCOUNT INFORMATION */}

                    <View style={styles.accountInfo}>

                        <Text style={styles.sectionLabel}>
                            // PAIDEIA ACCOUNT
                        </Text>

                        <Text style={styles.email}>
                            {email || 'No email available'}
                        </Text>

                    </View>

                    {/* GOOGLE */}

                    <View style={styles.providerCard}>

                        <View style={styles.providerHeader}>

                            <View style={styles.providerIdentity}>

                                <FontAwesome
                                    name="google"
                                    size={20}
                                    color={colors.fg}
                                />

                                <View style={styles.providerDetails}>

                                    <Text style={styles.providerName}>
                                        GOOGLE
                                    </Text>

                                    <Text style={styles.providerDescription}>
                                        Sign in with your Google account
                                    </Text>

                                </View>

                            </View>

                            <View style={styles.statusContainer}>

                                <View
                                    style={[
                                        styles.statusDot,
                                        {
                                            backgroundColor: isGoogleConnected
                                                ? '#22C55E'
                                                : '#F59E0B',
                                        },
                                    ]}
                                />

                                <Text style={styles.statusText}>
                                    {isGoogleConnected
                                        ? 'CONNECTED'
                                        : 'NOT CONNECTED'}
                                </Text>

                            </View>

                        </View>

                    </View>

                    {/* MICROSOFT */}

                    <View style={styles.providerCard}>

                        <View style={styles.providerHeader}>

                            <View style={styles.providerIdentity}>

                                <Ionicons
                                    name="logo-microsoft"
                                    size={20}
                                    color={colors.fg}
                                />

                                <View style={styles.providerDetails}>

                                    <Text style={styles.providerName}>
                                        MICROSOFT
                                    </Text>

                                    <Text style={styles.providerDescription}>
                                        Sign in with your Microsoft account
                                    </Text>

                                </View>

                            </View>

                            <View style={styles.statusContainer}>

                                <View
                                    style={[
                                        styles.statusDot,
                                        {
                                            backgroundColor: isMicrosoftConnected
                                                ? '#22C55E'
                                                : '#F59E0B',
                                        },
                                    ]}
                                />

                                <Text style={styles.statusText}>
                                    {isMicrosoftConnected
                                        ? 'CONNECTED'
                                        : 'NOT CONNECTED'}
                                </Text>

                            </View>

                        </View>

                        {!isMicrosoftConnected && (

                            <TouchableOpacity
                                style={[
                                    styles.connectButton,
                                    isLoading && { opacity: 0.7 },
                                ]}
                                onPress={handleConnectMicrosoft}
                                disabled={isLoading}
                                activeOpacity={0.8}
                            >

                                {isLoading ? (

                                    <ActivityIndicator
                                        size="small"
                                        color={colors.buttonFg}
                                    />

                                ) : (

                                    <Text style={styles.connectButtonText}>
                                        CONNECT MICROSOFT →
                                    </Text>

                                )}

                            </TouchableOpacity>

                        )}

                    </View>

                    {/* SECURITY INFORMATION */}

                    <View style={styles.notice}>

                        <Ionicons
                            name="shield-checkmark-outline"
                            size={20}
                            color={colors.accent}
                        />

                        <View style={styles.noticeContent}>

                            <Text style={styles.noticeTitle}>
                                ONE ACCOUNT, MULTIPLE SIGN-IN OPTIONS
                            </Text>

                            <Text style={styles.noticeText}>
                                Connecting another provider allows you to
                                access the same Paideia account using either
                                sign-in method. Your profile and academic
                                information remain associated with one account.
                            </Text>

                        </View>

                    </View>

                </View>

            </ScrollView>

        </View>
</Layout>
    );
}