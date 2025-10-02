import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { supabase, DelayWithAthlete } from '@/lib/supabase';
import { Trash2, Clock } from 'lucide-react-native';

export default function HistoryScreen() {
  const [delays, setDelays] = useState<DelayWithAthlete[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDelays();
  }, []);

  const fetchDelays = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('delays')
        .select(`
          *,
          athletes (*)
        `)
        .order('date', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDelays(data as DelayWithAthlete[] || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from('delays')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchDelays();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const renderDelay = ({ item }: { item: DelayWithAthlete }) => (
    <View style={styles.delayCard}>
      <View style={styles.delayHeader}>
        <View style={styles.delayInfo}>
          <Text style={styles.athleteName}>{item.athletes.name}</Text>
          {item.athletes.number && (
            <Text style={styles.athleteNumber}>#{item.athletes.number}</Text>
          )}
        </View>
        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
          <Trash2 size={20} color="#dc2626" />
        </TouchableOpacity>
      </View>

      <View style={styles.delayDetails}>
        <View style={styles.detailRow}>
          <Clock size={16} color="#6b7280" />
          <Text style={styles.detailText}>{item.delay_minutes} minutos</Text>
        </View>
        <Text style={styles.dateText}>{formatDate(item.date)}</Text>
      </View>

      {item.reason && (
        <View style={styles.reasonContainer}>
          <Text style={styles.reasonLabel}>Motivo:</Text>
          <Text style={styles.reasonText}>{item.reason}</Text>
        </View>
      )}
    </View>
  );

  const getTotalDelays = () => {
    return delays.reduce((sum, delay) => sum + delay.delay_minutes, 0);
  };

  return (
    <View style={styles.container}>
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {delays.length > 0 && (
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{delays.length}</Text>
            <Text style={styles.statLabel}>Atrasos Registados</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{getTotalDelays()}</Text>
            <Text style={styles.statLabel}>Minutos Totais</Text>
          </View>
        </View>
      )}

      <FlatList
        data={delays}
        renderItem={renderDelay}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={fetchDelays}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum atraso registado</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  delayCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  delayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  delayInfo: {
    flex: 1,
  },
  athleteName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  athleteNumber: {
    fontSize: 14,
    color: '#6b7280',
  },
  deleteButton: {
    padding: 4,
  },
  delayDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  dateText: {
    fontSize: 14,
    color: '#6b7280',
  },
  reasonContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  reasonLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 4,
  },
  reasonText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
    marginTop: 32,
  },
  errorContainer: {
    backgroundColor: '#fee2e2',
    padding: 12,
    margin: 16,
    borderRadius: 8,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
  },
});
