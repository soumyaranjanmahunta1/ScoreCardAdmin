import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/SimpleLineIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const API_URL = 'https://68e75da010e3f82fbf3ed1c5.mockapi.io/MatchLists';

const MatchListScreen = ({ navigation }) => {
  const [resultData, setResultData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [tournament, setTournament] = useState('');
  const [overs, setOvers] = useState('');

  const fetchResultData = async () => {
    try {
      const response = await axios.get(API_URL);
      setResultData(response.data);
    } catch (error) {
      console.error('Error fetching results:', error);
    } finally {
      setLoading(false);
    }
  };

  const createMatch = async () => {
    if (!teamA || !teamB || !tournament || !overs) {
      // Alert.alert('Error', 'All fields are required');
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'All fields are required!',
      });
      return;
    }

    const payload = {
      first_team_name: teamA,
      second_team_name: teamB,
      tournament_name: tournament,
      overs,
    };

    try {
      await axios.post(API_URL, payload);
      setShowModal(false);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Match created successfully!',
      });
      resetForm();
      fetchResultData();
    } catch (error) {
      console.log('Create match failed', error);
    }
  };

  const deleteMatch = async id => {
    Alert.alert('Delete Match', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await axios.delete(`${API_URL}/${id}`);
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Match deleted successfully!',
          });
          fetchResultData();
        },
      },
    ]);
  };

  const resetForm = () => {
    setTeamA('');
    setTeamB('');
    setTournament('');
    setOvers('');
  };

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      fetchResultData();
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.header}>Available Matches</Text>

        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => {
            setShowModal(true);
          }}
        >
          <Text style={styles.createText}>＋ Create</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Text style={styles.loading}>Loading...</Text>
      ) : (
        resultData.map(match => (
          <View key={match.id} style={styles.card}>
            <TouchableOpacity
              onPress={() => navigation.navigate('UpdateScore', { match })}
            >
              <Text style={styles.vsText}>
                {match.first_team_name} 🆚 {match.second_team_name}
              </Text>
              <Text style={styles.tournament}>{match.tournament_name}</Text>
              <Text style={styles.overs}>Overs: {match.overs}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteMatch(match.id)}
            >
              <Text style={styles.deleteText}>
                {' '}
                <Text style={{ color: 'red', fontSize: 20 }}>🗑️</Text>
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Create Match</Text>

            <TextInput
              style={styles.input}
              placeholder="Team A"
              placeholderTextColor="#999"
              value={teamA}
              onChangeText={setTeamA}
            />

            <TextInput
              style={styles.input}
              placeholder="Team B"
              placeholderTextColor="#999"
              value={teamB}
              onChangeText={setTeamB}
            />

            <TextInput
              style={styles.input}
              placeholder="Tournament Name"
              placeholderTextColor="#999"
              value={tournament}
              onChangeText={setTournament}
            />

            <TextInput
              style={styles.input}
              placeholder="Overs"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={overs}
              onChangeText={setOvers}
            />

            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  setShowModal(false);
                  resetForm();
                }}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.submitBtn} onPress={createMatch}>
                <Text style={styles.btnText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MatchListScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1221',
    padding: 20,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 25,
  },

  header: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },

  createBtn: {
    backgroundColor: '#00e676',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },

  createText: {
    fontWeight: 'bold',
    color: '#000',
  },

  loading: {
    color: '#fff',
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#1c2b45',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    position: 'relative',
  },

  deleteBtn: {
    position: 'absolute',
    right: 15,
    top: 15,
  },

  deleteText: {
    fontSize: 18,
  },

  vsText: {
    color: '#ffea00',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  tournament: {
    color: '#cfd8dc',
    fontSize: 16,
  },

  overs: {
    color: '#00e676',
    fontSize: 16,
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalBox: {
    backgroundColor: '#1c2b45',
    width: '90%',
    borderRadius: 15,
    padding: 20,
  },

  modalTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#263859',
    color: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },

  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  cancelBtn: {
    backgroundColor: '#ff5252',
    padding: 12,
    borderRadius: 10,
    width: '45%',
  },

  submitBtn: {
    backgroundColor: '#00e676',
    padding: 12,
    borderRadius: 10,
    width: '45%',
  },

  btnText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#000',
  },
});
