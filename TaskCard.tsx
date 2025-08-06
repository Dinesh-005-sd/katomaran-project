import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MoveVertical as MoreVertical, CreditCard as Edit, Trash2, Check, Clock } from 'lucide-react-native';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  status: 'open' | 'completed';
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  onToggleStatus: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TaskCard({ task, onToggleStatus, onEdit, onDelete }: TaskCardProps) {
  const isOverdue = () => {
    if (task.status === 'completed') return false;
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return '#EF4444';
      case 'medium':
        return '#F59E0B';
      case 'low':
        return '#10B981';
      default:
        return '#6B7280';
    }
  };

  const showActionMenu = () => {
    Alert.alert(
      'Task Actions',
      'What would you like to do with this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Edit', onPress: onEdit },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  return (
    <View style={[styles.container, task.status === 'completed' && styles.completedContainer]}>
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.checkbox, task.status === 'completed' && styles.checkedCheckbox]}
          onPress={onToggleStatus}
        >
          {task.status === 'completed' && <Check size={16} color="#FFFFFF" />}
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, task.status === 'completed' && styles.completedTitle]}>
            {task.title}
          </Text>
          <View style={styles.priorityContainer}>
            <View style={[styles.priorityDot, { backgroundColor: getPriorityColor(task.priority) }]} />
            <Text style={styles.priorityText}>{task.priority} priority</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.menuButton} onPress={showActionMenu}>
          <MoreVertical size={20} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {task.description && (
        <Text style={[styles.description, task.status === 'completed' && styles.completedText]}>
          {task.description}
        </Text>
      )}

      <View style={styles.footer}>
        <View style={styles.dateContainer}>
          <Clock size={16} color={isOverdue() ? '#EF4444' : '#6B7280'} />
          <Text style={[styles.dateText, isOverdue() && styles.overdueText]}>
            {formatDate(task.dueDate)}
          </Text>
          {isOverdue() && <Text style={styles.overdueLabel}>Overdue</Text>}
        </View>
        <Text style={[styles.status, task.status === 'completed' && styles.completedStatus]}>
          {task.status === 'completed' ? 'Completed' : 'Open'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#8B5CF6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  completedContainer: {
    backgroundColor: '#F9FAFB',
    borderLeftColor: '#10B981',
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkedCheckbox: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  priorityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  priorityText: {
    fontSize: 12,
    color: '#6B7280',
    textTransform: 'capitalize',
  },
  menuButton: {
    padding: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
    marginLeft: 36,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 36,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  overdueText: {
    color: '#EF4444',
  },
  overdueLabel: {
    fontSize: 10,
    color: '#EF4444',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
    textTransform: 'uppercase',
    fontWeight: '500',
  },
  status: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  completedStatus: {
    color: '#10B981',
  },
});