import { StyleSheet } from 'react-native';

export const makeStyles = (c) => StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: c.bg,
        paddingHorizontal: 24,
    },

    content: {
        flexGrow: 1,
        paddingVertical: 48,
    },

    inner: {
        width: '100%',
        maxWidth: 480,
        alignSelf: 'center',
    },

    labelBar: {
        fontSize: 10,
        letterSpacing: 2,
        color: c.accent,
        marginBottom: 32,
        fontFamily: 'monospace',
    },

    title: {
        fontSize: 30,
        fontWeight: '900',
        color: c.fg,
        letterSpacing: -1,
        marginBottom: 12,
    },

    subtitle: {
        fontSize: 12,
        color: c.fgMuted,
        marginBottom: 32,
        lineHeight: 20,
    },

    accountInfo: {
        borderWidth: 1,
        borderColor: c.border,
        padding: 16,
        marginBottom: 20,
        backgroundColor: c.surface,
    },

    sectionLabel: {
        fontSize: 10,
        letterSpacing: 1.5,
        color: c.accent,
        marginBottom: 10,
        fontFamily: 'monospace',
    },

    email: {
        fontSize: 13,
        color: c.fg,
        fontWeight: '600',
    },

    providerCard: {
        borderWidth: 1,
        borderColor: c.border,
        padding: 16,
        marginBottom: 14,
        backgroundColor: c.surface,
    },

    providerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
    },

    providerIdentity: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    providerDetails: {
        marginLeft: 14,
        flex: 1,
    },

    providerName: {
        fontSize: 12,
        fontWeight: 'bold',
        color: c.fg,
        letterSpacing: 1.2,
        fontFamily: 'monospace',
    },

    providerDescription: {
        fontSize: 10,
        color: c.fgMuted,
        marginTop: 5,
    },

    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        marginRight: 7,
    },

    statusText: {
        fontSize: 9,
        letterSpacing: 1,
        color: c.fgMuted,
        fontFamily: 'monospace',
    },

    connectButton: {
        marginTop: 20,
        paddingVertical: 13,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: c.border,
        backgroundColor: c.bg,
    },

    connectButtonText: {
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1.2,
        color: c.fg,
        fontFamily: 'monospace',
    },

    notice: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderWidth: 1,
        borderColor: c.border,
        padding: 16,
        marginTop: 20,
    },

    noticeContent: {
        flex: 1,
        marginLeft: 12,
    },

    noticeTitle: {
        fontSize: 10,
        color: c.fg,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 8,
        fontFamily: 'monospace',
    },

    noticeText: {
        fontSize: 11,
        color: c.fgMuted,
        lineHeight: 19,
    },

});