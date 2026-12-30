import { StyleSheet } from 'react-native';

export const makeStyles = (c) => StyleSheet.create({

    // BANNERS

    banner: {
        position: 'absolute',
        left: 16,
        right: 16,
        zIndex: 9999,
        elevation: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: c.border,
        backgroundColor: c.surface,
    },

    bannerTop: {
        top: 50,
    },

    bannerBottom: {
        bottom: 30,
    },

    bannerIcon: {
        marginRight: 12,
    },

    bannerContent: {
        flex: 1,
    },

    bannerTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        color: c.fg,
        letterSpacing: 1,
        marginBottom: 5,
        fontFamily: 'monospace',
    },

    bannerMessage: {
        fontSize: 11,
        color: c.fgMuted,
        lineHeight: 17,
    },

    closeButton: {
        padding: 5,
        marginLeft: 8,
    },

    // MODAL

    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },

    modalBackdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.65)',
    },

    modalCard: {
        width: '100%',
        maxWidth: 420,
        padding: 26,
        borderWidth: 1,
        borderColor: c.border,
        backgroundColor: c.surface,
        alignItems: 'center',
    },

    modalIcon: {
        marginBottom: 16,
    },

    modalType: {
        fontSize: 9,
        letterSpacing: 2,
        color: c.accent,
        marginBottom: 12,
        fontFamily: 'monospace',
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: c.fg,
        textAlign: 'center',
        marginBottom: 12,
    },

    modalMessage: {
        fontSize: 12,
        lineHeight: 20,
        color: c.fgMuted,
        textAlign: 'center',
        marginBottom: 24,
    },

    // ACTIONS

    actions: {
        flexDirection: 'row',
        width: '100%',
        gap: 10,
    },

    cancelButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: c.border,
        paddingVertical: 14,
        alignItems: 'center',
    },

    cancelText: {
        color: c.fgMuted,
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        fontFamily: 'monospace',
    },

    confirmButton: {
        flex: 1,
        backgroundColor: c.buttonBg,
        paddingVertical: 14,
        alignItems: 'center',
    },

    confirmText: {
        color: c.buttonFg,
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        fontFamily: 'monospace',
    },

    primaryButton: {
        width: '100%',
        backgroundColor: c.buttonBg,
        paddingVertical: 14,
        alignItems: 'center',
    },

    primaryButtonText: {
        color: c.buttonFg,
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        fontFamily: 'monospace',
    },

        // MARQUEE / SCROLLING ANNOUNCEMENT

    marqueeContainer: {
        position: 'absolute',
        top: 45,
        left: 0,
        right: 0,
        height: 48,
        zIndex: 9999,
        elevation: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        backgroundColor: c.surface,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: c.border,
    },

    marqueeIcon: {
        marginRight: 12,
    },

    marqueeTrack: {
        flex: 1,
        height: '100%',
        justifyContent: 'center',
        overflow: 'hidden',
    },

    marqueeText: {
        position: 'absolute',
        fontSize: 12,
        fontWeight: '600',
        color: c.fg,
        letterSpacing: 0.5,
    },

    marqueeClose: {
        marginLeft: 10,
        padding: 5,
    },

    // TOAST / SNACKBAR

    toastContainer: {
        position: 'absolute',
        bottom: 35,
        left: 16,
        right: 16,
        zIndex: 9999,
        elevation: 20,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: c.surface,
        borderWidth: 1,
        borderColor: c.border,
    },

    toastIcon: {
        marginRight: 12,
    },

    toastContent: {
        flex: 1,
    },

    toastTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: c.fg,
        marginBottom: 4,
    },

    toastMessage: {
        fontSize: 11,
        lineHeight: 16,
        color: c.fgMuted,
    },

    snackbarAction: {
        marginLeft: 12,
        paddingVertical: 8,
        paddingHorizontal: 5,
    },

    snackbarActionText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: c.accent,
        letterSpacing: 1,
    },

});