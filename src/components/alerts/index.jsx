import React, {
    createContext,
    useContext,
    useState,
    useRef,
    useEffect,
    useCallback,
} from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Pressable,
    Animated,
    Easing,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import { useTheme } from '../../theme/themeContext.jsx';
import { makeStyles } from './css.js';

const AlertContext = createContext(null);

const ALERT_CONFIG = {
    success: {
        icon: 'checkmark-circle',
        color: '#22C55E',
        label: 'SUCCESS',
    },
    error: {
        icon: 'close-circle',
        color: '#EF4444',
        label: 'ERROR',
    },
    warning: {
        icon: 'warning',
        color: '#F59E0B',
        label: 'WARNING',
    },
    info: {
        icon: 'information-circle',
        color: '#3B82F6',
        label: 'INFORMATION',
    },
    confirm: {
        icon: 'help-circle',
        color: '#8B5CF6',
        label: 'CONFIRMATION',
    },
};

/**
 * Marquee component
 * Continuously scrolls text from right to left.
 */
const Marquee = ({ message, styles }) => {

    const translateX = useRef(new Animated.Value(0)).current;

    const [containerWidth, setContainerWidth] = useState(0);
    const [textWidth, setTextWidth] = useState(0);

    useEffect(() => {

        if (!containerWidth || !textWidth) return;

        translateX.setValue(containerWidth);

        const distance = containerWidth + textWidth;

        const animation = Animated.loop(
            Animated.timing(translateX, {
                toValue: -textWidth,
                duration: Math.max(5000, distance * 25),
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );

        animation.start();

        return () => {
            animation.stop();
        };

    }, [containerWidth, textWidth, message, translateX]);

    return (
        <View
            style={styles.marqueeTrack}
            onLayout={(event) => {
                setContainerWidth(event.nativeEvent.layout.width);
            }}
        >

            <Animated.Text
                onLayout={(event) => {
                    setTextWidth(event.nativeEvent.layout.width);
                }}
                style={[
                    styles.marqueeText,
                    {
                        transform: [{ translateX }],
                    },
                ]}
            >
                {message}
            </Animated.Text>

        </View>
    );
};

export const AlertProvider = ({ children }) => {

    const { colors } = useTheme();
    const styles = makeStyles(colors);

    const [alert, setAlert] = useState(null);

    const timerRef = useRef(null);
    const resolverRef = useRef(null);

    const clearTimer = useCallback(() => {

        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

    }, []);

    const closeAlert = useCallback((result = false) => {

        clearTimer();

        setAlert(null);

        if (resolverRef.current) {
            resolverRef.current(result);
            resolverRef.current = null;
        }

    }, [clearTimer]);

    useEffect(() => {
        return () => {

            clearTimer();

            if (resolverRef.current) {
                resolverRef.current(false);
                resolverRef.current = null;
            }

        };
    }, [clearTimer]);

    const showAlert = useCallback((options = {}) => {

        clearTimer();

        // If another alert replaces a pending confirmation,
        // resolve the old confirmation safely.
        if (resolverRef.current) {
            resolverRef.current(false);
            resolverRef.current = null;
        }

        const variant = options.variant || 'popup';

        const defaultDurations = {
            'banner-top': 3500,
            'banner-bottom': 3500,
            toast: 2500,
            snackbar: 5000,
            marquee: 0,
        };

        const config = {
            type: options.type || 'info',
            variant,
            title: options.title || 'Notification',
            message: options.message || '',
            duration: options.duration ?? defaultDurations[variant] ?? 0,
            confirmText: options.confirmText || 'CONTINUE',
            cancelText: options.cancelText || 'CANCEL',
            actionLabel: options.actionLabel || null,
            onAction: options.onAction || null,
            dismissible: options.dismissible ?? true,
        };

        setAlert(config);

        if (config.duration > 0) {
            timerRef.current = setTimeout(() => {
                closeAlert();
            }, config.duration);
        }

    }, [clearTimer, closeAlert]);

    const confirm = useCallback((options = {}) => {

        return new Promise((resolve) => {

            clearTimer();

            if (resolverRef.current) {
                resolverRef.current(false);
            }

            resolverRef.current = resolve;

            setAlert({
                type: options.type || 'warning',
                variant: 'confirm',
                title: options.title || 'Are you sure?',
                message: options.message || 'Do you want to continue?',
                confirmText: options.confirmText || 'CONTINUE',
                cancelText: options.cancelText || 'CANCEL',
                dismissible: options.dismissible ?? true,
            });

        });

    }, [clearTimer]);

    const handleConfirm = () => {
        closeAlert(true);
    };

    const handleCancel = () => {
        closeAlert(false);
    };

    const handleAction = async () => {

        if (!alert?.onAction) {
            closeAlert();
            return;
        }

        try {
            await alert.onAction();
        } finally {
            closeAlert();
        }
    };

    const renderIcon = (type, size = 28) => {

        const config = ALERT_CONFIG[type] || ALERT_CONFIG.info;

        return (
            <Ionicons
                name={config.icon}
                size={size}
                color={config.color}
            />
        );
    };

    // TOP / BOTTOM BANNERS
    const renderBanner = () => {

        if (!alert) return null;

        return (
            <View
                style={[
                    styles.banner,
                    alert.variant === 'banner-top'
                        ? styles.bannerTop
                        : styles.bannerBottom,
                ]}
            >

                <View style={styles.bannerIcon}>
                    {renderIcon(alert.type)}
                </View>

                <View style={styles.bannerContent}>

                    <Text style={styles.bannerTitle}>
                        {alert.title}
                    </Text>

                    <Text style={styles.bannerMessage}>
                        {alert.message}
                    </Text>

                </View>

                {alert.dismissible && (
                    <TouchableOpacity
                        onPress={handleCancel}
                        style={styles.closeButton}
                    >
                        <Ionicons
                            name="close"
                            size={20}
                            color={colors.fgMuted}
                        />
                    </TouchableOpacity>
                )}

            </View>
        );
    };

    // FULL-WIDTH SCROLLING ANNOUNCEMENT
    const renderMarquee = () => {

        if (!alert) return null;

        const config = ALERT_CONFIG[alert.type] || ALERT_CONFIG.info;

        return (
            <View style={styles.marqueeContainer}>

                <View style={styles.marqueeIcon}>
                    {renderIcon(alert.type, 20)}
                </View>

                <Marquee
                    message={alert.message}
                    styles={styles}
                />

                {alert.dismissible && (
                    <TouchableOpacity
                        onPress={handleCancel}
                        style={styles.marqueeClose}
                    >
                        <Ionicons
                            name="close"
                            size={19}
                            color={colors.fgMuted}
                        />
                    </TouchableOpacity>
                )}

            </View>
        );
    };

    // TOAST / SNACKBAR
    const renderToast = () => {

        if (!alert) return null;

        const isSnackbar = alert.variant === 'snackbar';

        return (
            <View style={styles.toastContainer}>

                <View style={styles.toastIcon}>
                    {renderIcon(alert.type, 24)}
                </View>

                <View style={styles.toastContent}>

                    <Text style={styles.toastTitle}>
                        {alert.title}
                    </Text>

                    <Text style={styles.toastMessage}>
                        {alert.message}
                    </Text>

                </View>

                {isSnackbar && alert.actionLabel && (
                    <TouchableOpacity
                        onPress={handleAction}
                        style={styles.snackbarAction}
                    >
                        <Text style={styles.snackbarActionText}>
                            {alert.actionLabel}
                        </Text>
                    </TouchableOpacity>
                )}

                {alert.dismissible && (
                    <TouchableOpacity
                        onPress={handleCancel}
                        style={styles.closeButton}
                    >
                        <Ionicons
                            name="close"
                            size={19}
                            color={colors.fgMuted}
                        />
                    </TouchableOpacity>
                )}

            </View>
        );
    };

    // MODAL / CONFIRMATION
    const renderModal = () => {

        if (!alert) return null;

        const isConfirmation = alert.variant === 'confirm';

        return (
            <Modal
                visible
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={() => {
                    if (alert.dismissible) {
                        handleCancel();
                    }
                }}
            >

                <View style={styles.modalOverlay}>

                    <Pressable
                        style={styles.modalBackdrop}
                        onPress={() => {
                            if (alert.dismissible) {
                                handleCancel();
                            }
                        }}
                    />

                    <View style={styles.modalCard}>

                        <View style={styles.modalIcon}>
                            {renderIcon(alert.type, 32)}
                        </View>

                        <Text style={styles.modalType}>
                            {ALERT_CONFIG[alert.type]?.label || 'NOTIFICATION'}
                        </Text>

                        <Text style={styles.modalTitle}>
                            {alert.title}
                        </Text>

                        <Text style={styles.modalMessage}>
                            {alert.message}
                        </Text>

                        {isConfirmation ? (

                            <View style={styles.actions}>

                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={handleCancel}
                                >
                                    <Text style={styles.cancelText}>
                                        {alert.cancelText}
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.confirmButton}
                                    onPress={handleConfirm}
                                >
                                    <Text style={styles.confirmText}>
                                        {alert.confirmText}
                                    </Text>
                                </TouchableOpacity>

                            </View>

                        ) : (

                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleCancel}
                            >
                                <Text style={styles.primaryButtonText}>
                                    {alert.confirmText}
                                </Text>
                            </TouchableOpacity>

                        )}

                    </View>

                </View>

            </Modal>
        );
    };

    const variant = alert?.variant;

    return (

        <AlertContext.Provider
            value={{
                showAlert,
                confirm,
            }}
        >

            {children}

            {variant === 'banner-top' || variant === 'banner-bottom'
                ? renderBanner()
                : null}

            {variant === 'marquee'
                ? renderMarquee()
                : null}

            {variant === 'toast' || variant === 'snackbar'
                ? renderToast()
                : null}

            {alert && ![
                'banner-top',
                'banner-bottom',
                'marquee',
                'toast',
                'snackbar',
            ].includes(variant) && renderModal()}

        </AlertContext.Provider>

    );
};

export const useAlert = () => {

    const context = useContext(AlertContext);

    if (!context) {
        throw new Error(
            'useAlert must be used inside AlertProvider.'
        );
    }

    return context;
};