import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveHeader } from '../components/ResponsiveHeader';
import { AdaptiveLayout, FeatureCard, StatsRow } from '../components/AdaptiveLayout';

export default function HomeScreen() {
    return (
        <View style={styles.root}>
            <ResponsiveHeader
                title="🏠 Home"
                rightAction={{ icon: '🔔', onPress: () => console.log('bell') }}
            />
            <AdaptiveLayout
                content={
                    <View>
                        <StatsRow
                            stats={[
                                { label: 'Users', value: '1.2K' },
                                { label: 'Posts', value: '340' },
                                { label: 'Likes', value: '8.9K' },
                            ]}
                        />
                        <FeatureCard
                            icon="🚀"
                            title="Fast Performance"
                            description="Optimized for all screen sizes and orientations."
                            variant="primary"
                        />
                        <FeatureCard
                            icon="🎨"
                            title="Beautiful Design"
                            description="Responsive layouts that adapt to any device."
                            variant="secondary"
                        />
                        <FeatureCard
                            icon="🔒"
                            title="Secure & Reliable"
                            description="Safe area handling for notched devices."
                            variant="accent"
                        />
                    </View>
                }
                footer={<Text style={styles.footerText}>© 2026 My App</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    root: { flex: 1 },
    footerText: { textAlign: 'center', color: '#999', fontSize: 12 },
});