import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResponsiveHeader } from '../components/ResponsiveHeader';
import { AdaptiveLayout } from '../components/AdaptiveLayout';
import { GridLayout, Card } from '../components/GridLayout';

export default function GridScreen() {
    return (
        <View style={styles.root}>
            <ResponsiveHeader title="📊 Grid Layout" />
            <AdaptiveLayout
                content={
                    <View>
                        <Text style={styles.sectionTitle}>2 Column Grid</Text>
                        <GridLayout columns={2} spacing={12}>
                            <Card title="Card 1" subtitle="Subtitle 1" />
                            <Card title="Card 2" subtitle="Subtitle 2" />
                            <Card title="Card 3" subtitle="Subtitle 3" />
                            <Card title="Card 4" subtitle="Subtitle 4" />
                        </GridLayout>

                        <Text style={styles.sectionTitle}>3 Column Grid</Text>
                        <GridLayout columns={3} spacing={8}>
                            <Card title="A" subtitle="col 1" />
                            <Card title="B" subtitle="col 2" />
                            <Card title="C" subtitle="col 3" />
                            <Card title="D" subtitle="col 1" />
                            <Card title="E" subtitle="col 2" />
                            <Card title="F" subtitle="col 3" />
                        </GridLayout>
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
    footerText: { textAlign: 'center', color: '#999', fontSize: 12 },
});