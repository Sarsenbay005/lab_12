import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ResponsiveHeader, ResponsiveContainer } from '../components/ResponsiveHeader';
import { AdaptiveLayout } from '../components/AdaptiveLayout';

export default function SettingsScreen() {
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;

    const settingItems = [
        { icon: '👤', label: 'Profile', value: 'John Doe' },
        { icon: '🌐', label: 'Language', value: 'Қазақша' },
        { icon: '🔔', label: 'Notifications', value: 'On' },
        { icon: '🌙', label: 'Dark Mode', value: 'Off' },
        { icon: '📱', label: 'Device', value: isTablet ? 'Tablet' : 'Phone' },
        { icon: '📐', label: 'Screen Width', value: `${Math.round(width)}px` },
    ];

    return (
        <View style={styles.root}>
            <ResponsiveHeader title="⚙️ Settings" />
            <AdaptiveLayout
                content={
                    <View>
                        <Text style={styles.sectionTitle}>Device Info</Text>
                        {settingItems.map((item, index) => (
                            <View key={index} style={styles.settingRow}>
                                <Text style={styles.settingIcon}>{item.icon}</Text>
                                <Text style={styles.settingLabel}>{item.label}</Text>
                                <Text style={styles.settingValue}>{item.value}</Text>
                            </View>
                        ))}

                        <Text style={styles.sectionTitle}>Layout Mode</Text>
                        <View style={styles.infoCard}>
                            <Text style={styles.infoText}>
                                {isTablet
                                    ? '📟 Tablet mode: 2-column layout active'
                                    : '📱 Phone mode: single column layout active'}
                            </Text>
                        </View>
                    </View>
                }
                footer={<Text style={styles.footerText}>© 2026 My App</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 12,
        marginTop: 8,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    settingIcon: { fontSize: 20, marginRight: 12 },
    settingLabel: { flex: 1, fontSize: 15, color: '#333', fontWeight: '500' },
    settingValue: { fontSize: 14, color: '#0066cc', fontWeight: '600' },
    infoCard: {
        backgroundColor: '#e8f4ff',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#0066cc',
    },
    infoText: { fontSize: 14, color: '#0066cc', fontWeight: '500' },
    footerText: { textAlign: 'center', color: '#999', fontSize: 12 },
});