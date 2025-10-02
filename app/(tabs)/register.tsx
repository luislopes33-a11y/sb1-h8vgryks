import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { supabase, Athlete } from '@/lib/supabase';
import { CircleCheck as CheckCircle2 } from 'lucide-react-native';

export default function RegisterDelayScreen() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [selectedAthlete, setSelectedAthlete] = useState<string | null>(null);
  const [delayMinutes, setDelayMinutes] = useState('');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchAthletes();
  }, []);

  const fetchAthletes = async () => {
    try {
      const { data, error } = await supabase
        .from('athletes')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setAthletes(data || []);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async () => {
    setError(null);
    setSuccess(false);

    if (!selectedAthlete) {
      setError('Selecione um atleta');
      return;
    }

    if (!delayMinutes || parseInt(delayMinutes) <= 0) {
      setError('Introduza o tempo de atraso em minutos');
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase
        .from('delays')
        .insert({
          athlete_id: selectedAthlete,
          delay_minutes: parseInt(delayMinutes),
          date,
          reason: reason.trim(),
        });

      if (error) throw error;

      setSuccess(true);
      setSelectedAthlete(null);
      setDelayMinutes('');
      setReason('');
      setDate(new Date().toISOString().split('T')[0]);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Registar Atraso</Text>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {success && (
          <View style={styles.successContainer}>
            <CheckCircle2 size={20} color="#059669" />
            <Text style={styles.successText}>Atraso registado com sucesso!</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Data</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-MM-DD"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Atleta *</Text>
          <View style={styles.athleteList}>
            {athletes.map((athlete) => (
              <TouchableOpacity
                key={athlete.id}
                style={[
                  styles.athleteItem,
                  selectedAthlete === athlete.id && styles.athleteItemSelected,
                ]}
                onPress={() => setSelectedAthlete(athlete.id)}
              >
                <View style={styles.athleteItemInfo}>
                  <Text style={[
                    styles.athleteItemName,
                    selectedAthlete === athlete.id && styles.athleteItemNameSelected,
                  ]}>
                    {athlete.name}
                  </Text>
                  {athlete.number && (
                    <Text style={[
                      styles.athleteItemNumber,
                      selectedAthlete === athlete.id && styles.athleteItemNumberSelected,
                    ]}>
                      #{athlete.number}
                    </Text>
                  )}
                </View>
                {selectedAthlete === athlete.id && (
                  <CheckCircle2 size={20} color="#2563eb" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Tempo de Atraso (minutos) *</Text>
          <TextInput
            style={styles.input}
            value={delayMinutes}
            onChangeText={setDelayMinutes}
            placeholder="Ex: 15"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Motivo (opcional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={reason}
            onChangeText={setReason}
            placeholder="Descreva o motivo do atraso..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'A registar...' : 'Registar Atraso'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
  },
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  athleteList: {
    gap: 8,
  },
  athleteItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  athleteItemSelected: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  athleteItemInfo: {
    flex: 1,
  },
  athleteItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  athleteItemNameSelected: {
    color: '#2563eb',
  },
  athleteItemNumber: {
    fontSize: 14,
    color: '#6b7280',
  },
  athleteItemNumberSelected: {
    color: '#2563eb',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
  },
  successContainer: {
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  successText: {
    color: '#059669',
    fontSize: 14,
    fontWeight: '600',
  },
});
