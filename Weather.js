import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { supabase } from './supabase';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city) return;
    
    try {
      setError('');
      setWeatherData(null);
      
      const response = await fetch(`https://wttr.in/${city}?format=j1`);
      const data = await response.json();
      
      if (!response.ok || !data.current_condition) {
        setError('City not found');
        return;
      }
      
      setWeatherData({
        name: city,
        temp: data.current_condition[0].temp_C,
        desc: data.current_condition[0].weatherDesc[0].value
      });
    } catch (err) {
      setError('Failed to reach the weather service');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Weather Search</Text>
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.searchSection}>
        <TextInput
          style={styles.input}
          placeholder="Enter city name..."
          value={city}
          onChangeText={setCity}
        />
        <TouchableOpacity style={styles.button} onPress={fetchWeather}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {weatherData && (
        <View style={styles.resultCard}>
          <Text style={styles.tempText}>{weatherData.temp}°C</Text>
          <Text style={styles.cityText}>{weatherData.name}</Text>
          <Text style={styles.descText}>{weatherData.desc}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    padding: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
    color: '#1a1a1a',
  },
  signOutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dc3545',
  },
  signOutText: {
    color: '#dc3545',
    fontSize: 14,
    fontWeight: '600',
  },
  searchSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  input: {
    flex: 1,
    height: 54,
    borderWidth: 1.5,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  button: {
    height: 54,
    paddingHorizontal: 24,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  resultCard: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#f8f9fa',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  tempText: {
    fontSize: 72,
    fontWeight: '900',
    letterSpacing: -3,
    color: '#1a1a1a',
  },
  cityText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginTop: 8,
  },
  descText: {
    fontSize: 18,
    color: '#666',
    textTransform: 'capitalize',
    marginTop: 4,
  },
  errorText: {
    color: '#dc3545',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  }
});