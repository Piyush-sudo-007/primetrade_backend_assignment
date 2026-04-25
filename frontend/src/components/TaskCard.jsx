import { Pencil, Trash2, Clock, CheckCircle2, CircleDashed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function TaskCard({ task, onEdit, onDelete }) {
  const { user } = useAuth();
  
  const statusConfig = {
    'pending': { icon: CircleDashed, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
    'in-progress': { icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
    'completed': { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' }
  };

  const config = statusConfig[task.status] || statusConfig['pending'];
  const StatusIcon = config.icon;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 flex-1">{task.title}</h3>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.color} ${config.border} ml-3`}>
          <StatusIcon size={14} />
          <span className="capitalize">{task.status.replace('-', ' ')}</span>
        </span>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 min-h-[40px]">{task.description}</p>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="text-xs text-gray-500">
          <div>Created: {formatDate(task.createdAt)}</div>
          {user?.role === 'admin' && task.user?.name && (
            <div className="mt-1 font-medium text-blue-600">User: {task.user.name}</div>
          )}
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit task"
          >
            <Pencil size={18} />
          </button>
          <button 
            onClick={() => onDelete(task._id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
