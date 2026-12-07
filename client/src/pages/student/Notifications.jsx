import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from '../../store/slices/notificationSlice';
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Info,
  ExternalLink,
  CheckCheck,
  Trash2,
} from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function Notifications() {
  const dispatch = useDispatch();
  const { items: notifications, unreadCount, isLoading } = useSelector((state) => state.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const handleMarkRead = (id) => {
    dispatch(markNotificationAsRead(id));
  };

  const handleMarkAllRead = () => {
    dispatch(markAllNotificationsAsRead());
  };

  const handleDelete = (id) => {
    dispatch(deleteNotification(id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Official Communications
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Notifications & Alerts Inbox
          </h1>
          <p className="text-xs text-slate-500">
            Real-time status updates, correction notices, and disbursement announcements.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-1.5 shadow-xs"
          >
            <CheckCheck className="w-4 h-4 text-emerald-600" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        {isLoading ? (
          <LoadingSpinner text="Fetching notifications..." />
        ) : notifications.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500 space-y-2">
            <Bell className="w-10 h-10 text-slate-300 mx-auto" />
            <p>Your notification inbox is clean. No active alerts.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((notif) => {
              const isUnread = !notif.isRead;
              return (
                <div
                  key={notif._id}
                  className={`py-4 px-3 rounded-2xl transition-all flex items-start justify-between gap-4 ${
                    isUnread ? 'bg-amber-50/50' : 'hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start space-x-3.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        notif.type === 'success'
                          ? 'bg-emerald-100 text-emerald-800'
                          : notif.type === 'action_required'
                          ? 'bg-rose-100 text-rose-800'
                          : notif.type === 'warning'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {notif.type === 'success' ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : notif.type === 'action_required' ? (
                        <AlertCircle className="w-5 h-5" />
                      ) : (
                        <Info className="w-5 h-5" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-heading font-bold text-sm text-[#0b2545]">
                          {notif.title}
                        </h4>
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                        {notif.message}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        {new Date(notif.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    {notif.link && (
                      <Link
                        to={notif.link}
                        onClick={() => handleMarkRead(notif._id)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#0b2545] text-white text-[11px] font-semibold hover:bg-[#133b5c]"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}

                    {isUnread && (
                      <button
                        onClick={() => handleMarkRead(notif._id)}
                        className="text-[11px] text-slate-500 hover:text-slate-800 underline"
                      >
                        Mark as Read
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(notif._id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete notification"
                      aria-label="Delete notification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
