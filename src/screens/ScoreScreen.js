import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import Toast from 'react-native-toast-message';

const ScoreScreen = () => {
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchResultData = async () => {
    try {
      const response = await axios.get(
        'https://68e75da010e3f82fbf3ed1c5.mockapi.io/UpdateScore',
      );
      setResultData(response.data[0]);
    } catch (error) {
      console.error('Error fetching results:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // First load / screen focus
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchResultData();
    }, []),
  );

  // Pull-to-refresh handler
  const onRefresh = () => {
    setRefreshing(true);
    fetchResultData();
  };

  // Initial loader
  if (loading && !refreshing) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ffea00" />
        <Text style={styles.loadingText}>Loading score...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#0B1221' }}
      contentContainerStyle={{ alignItems: 'center', paddingTop: 50 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#ffea00"
        />
      }
    >
      {/* Match Header */}
      <Text style={styles.vsText}>
        {resultData?.teamA} 🆚 {resultData?.teamB}
      </Text>

      <Text style={styles.batting}>
        {resultData?.battingTeam} is Batting 🏏
      </Text>

      {/* Score */}
      <Text style={styles.score}>
        {resultData?.totalRun} / {resultData?.totalWicket}
      </Text>

      <Text style={styles.targetText}>Target :- {resultData?.target}</Text>

      {/* Batsmen */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Batsmen</Text>
        <Text style={styles.item}>• {resultData?.batsmenA}</Text>
        <Text style={styles.item}>• {resultData?.batsmenB}</Text>
      </View>

      {/* Bowler */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bowler</Text>
        <Text style={styles.item}>• {resultData?.bowler}</Text>
      </View>
    </ScrollView>
  );
};

export default ScoreScreen;

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    backgroundColor: '#0B1221',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 16,
  },

  vsText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },

  batting: {
    fontSize: 18,
    color: '#00e676',
    marginBottom: 20,
  },

  score: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#ffea00',
    marginBottom: 10,
  },

  targetText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },

  card: {
    width: '90%',
    backgroundColor: '#1c2b45',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
    fontWeight: 'bold',
  },

  item: {
    fontSize: 16,
    color: '#cfd8dc',
    marginBottom: 5,
  },
});
