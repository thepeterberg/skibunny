import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ResortInfo({ resort }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.7}
      >
        <View style={styles.headerLeft}>
          <Ionicons name="snow" size={18} color="#4285F4" />
          <Text style={styles.title}>{resort.name}</Text>
        </View>
        <Ionicons
          name={expanded ? 'chevron-down' : 'chevron-up'}
          size={18}
          color="#999"
        />
      </TouchableOpacity>

      {expanded && (
        <View style={styles.body}>
          <Text style={styles.location}>{resort.location}</Text>

          <View style={styles.statsGrid}>
            <StatItem label="Base" value={`${resort.base.elevation} ft`} />
            <StatItem label="Summit" value={`${resort.summit.elevation} ft`} />
            <StatItem label="Vertical" value={`${resort.stats.verticalDrop} ft`} />
            <StatItem label="Runs" value={`${resort.stats.runs}`} />
            <StatItem label="Lifts" value={`${resort.stats.lifts}`} />
            <StatItem label="Acres" value={`${resort.stats.skiableAcres}`} />
          </View>

          <View style={styles.terrainRow}>
            <TerrainBar
              label="Beginner"
              pct={resort.stats.terrainBreakdown.beginner}
              color="#4CAF50"
            />
            <TerrainBar
              label="Intermediate"
              pct={resort.stats.terrainBreakdown.intermediate}
              color="#2196F3"
            />
            <TerrainBar
              label="Advanced"
              pct={resort.stats.terrainBreakdown.advanced}
              color="#212121"
            />
          </View>
        </View>
      )}
    </View>
  );
}

function StatItem({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function TerrainBar({ label, pct, color }) {
  return (
    <View style={styles.terrainItem}>
      <View style={styles.terrainBarBg}>
        <View style={[styles.terrainBarFill, { width: `${pct}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.terrainLabel}>{label} {pct}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
  },
  body: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 10,
  },
  stat: {
    width: '30%',
    backgroundColor: 'rgba(0,0,0,0.04)',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  statLabel: {
    fontSize: 10,
    color: '#888',
    marginTop: 2,
  },
  terrainRow: {
    gap: 6,
  },
  terrainItem: {
    gap: 2,
  },
  terrainBarBg: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  terrainBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  terrainLabel: {
    fontSize: 10,
    color: '#666',
  },
});
