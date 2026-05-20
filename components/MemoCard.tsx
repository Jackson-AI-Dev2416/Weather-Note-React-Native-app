import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MemoCardProps {
  title: string;
  content: string;
  date: string;
  onPress?: () => void;
  onDelete?: () => void;
}

export default function MemoCard({ title, content, date, onPress, onDelete }: MemoCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.content} numberOfLines={2}>
        {content}
      </Text>
      <View style={styles.footer}>
        <Text style={styles.date}>{date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f1f5f9',
    flex: 1,
    letterSpacing: 0.3,
  },
  deleteButton: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: '#334155',
  },
  deleteIcon: {
    fontSize: 14,
    opacity: 0.7,
  },
  content: {
    fontSize: 14,
    color: '#94a3b8',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  date: {
    fontSize: 11,
    color: '#64748b',
  },
});