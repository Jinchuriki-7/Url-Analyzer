import React, { useState } from 'react';
import {
  Lock,
  Mail,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  LogOut,
  FileCheck2,
  Sparkles,
  ShieldCheck,
  Calendar,
  Layers,
  ExternalLink,
  Download,
  MessageSquare,
  Send,
  Check,
  Bell,
  Activity
} from 'lucide-react';

const MILESTONES = [
  {
    id: 'M1',
    title: 'টেকনিক্যাল SEO ও সাইট আর্কিটেকচার অডিট',
    progress: 100,
    status: 'completed',
    dueDate: '১০ ডিসেম্বর, ২০২৬',
    deliverables: ['SSL ও সার্ভার হেলথ রিপোর্ট', 'হেডিং ও মেটা ট্যাগ অডিট']
  },
  {
    id: 'M2',
    title: 'অটোমেশন ড্যাশবোর্ড ও স্ট্যাটাস ফিল্টারিং',
    progress: 100,
    status: 'completed',
    dueDate: '১৫ ডিসেম্বর, ২০২৬',
    deliverables: ['ফিল্টারযোগ্য ডেটা টেবিল', 'মোবাইল স্ট্যাকড কার্ড ভিউ']
  },
  {
    id: 'M3',
    title: 'ব্যাচ URL অডিট ও ১-ক্লিক ক্লায়েন্ট এক্সপোর্ট',
    progress: 80,
    status: 'in_progress',
    dueDate: '২৪ ডিসেম্বর, ২০২৬',
    deliverables: ['৫-URL ব্যাচ প্রগ্রেস ইঞ্জিন', 'ক্লায়েন্ট-রেডি PDF ও টেক্সট এক্সপোর্ট']
  },
  {
    id: 'M4',
    title: 'চূড়ান্ত ক্লায়েন্ট পোর্টাল ও API ইন্টিগ্রেশন',
    progress: 25,
    status: 'pending',
    dueDate: '৩০ ডিসেম্বর, ২০২৬',
    deliverables: ['লাইভ API সিঙ্ক', 'প্রোডাকশন হ্যান্ডওভার']
  }
];

export default function ClientPortal({ initialLoggedIn = false, onBackToAnalyzer }) {
  const [isLoggedIn, setIsLoggedIn] = useState(initialLoggedIn);
  const [email, setEmail] = useState('client@prostutibd.com');
  const [accessCode, setAccessCode] = useState('PRST-2026-VIP');
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [downloadedId, setDownloadedId] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const [commentsByMilestone, setCommentsByMilestone] = useState({
    M1: [{ text: 'খুবই পরিচ্ছন্ন রিপোর্ট, সবগুলো পয়েন্ট স্পষ্ট।', time: 'আজ, ২:১৫ PM' }],
    M3: [{ text: 'ব্যাচ প্রগ্রেস বারটি দারুণ কাজ করছে।', time: 'আজ, ৪:৩০ PM' }]
  });
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'M3 ব্যাচ অডিট রিপোর্ট আপলোড হয়েছে', time: '১০ মিনিট আগে', unread: true },
    { id: 2, title: 'ক্লায়েন্ট ফিডব্যাক যুক্ত হয়েছে (M1)', time: '১ ঘণ্টা আগে', unread: true },
    { id: 3, title: 'M2 ডেলিভারেবলস অনুমোদিত হয়েছে', time: 'গতকাল', unread: false }
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const recentUpdates = [
    { id: 1, title: 'M3_Batch_Audit_Report.pdf আপলোড করা হয়েছে', actor: 'সিস্টেম অটোমেশন', time: '১০ মিনিট আগে', type: 'file' },
    { id: 2, title: 'ক্লায়েন্ট M1 রিপোর্টে নতুন মতামত দিয়েছেন', actor: 'Farhanul (Client)', time: '১ ঘণ্টা আগে', type: 'comment' },
    { id: 3, title: 'M2 অটোমেশন ড্যাশবোর্ড ১০০% সম্পন্ন হয়েছে', actor: 'ডেভেলপমেন্ট টিম', time: 'গতকাল, ৫:২০ PM', type: 'milestone' },
    { id: 4, title: 'SSL ও সার্ভার হেলথ অডিট ফাইল সংযুক্ত হয়েছে', actor: 'সিস্টেম অটোমেশন', time: '২ দিন আগে', type: 'file' }
  ];

  const handleDownloadPdf = (milestone) => {
    setDownloadedId(milestone.id);
    setTimeout(() => setDownloadedId(null), 1800);
    window.print();
  };

  const handleAddComment = (milestoneId, e) => {
    e.preventDefault();
    const text = (commentInputs[milestoneId] || '').trim();
    if (!text) return;
    setCommentsByMilestone((prev) => ({
      ...prev,
      [milestoneId]: [
        ...(prev[milestoneId] || []),
        { text, time: 'এইমাত্র' }
      ]
    }));
    setCommentInputs((prev) => ({ ...prev, [milestoneId]: '' }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !accessCode.trim()) {
      setLoginError('অনুগ্রহ করে ইমেইল এবং অ্যাক্সেস কোড দিন।');
      return;
    }
    setLoginError('');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsLoggedIn(true);
    }, 450);
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto my-6 bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/90 p-6 sm:p-8">
        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-sky-500 text-white flex items-center justify-center mx-auto shadow-md shadow-brand-500/25">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold">
            <span>ক্লায়েন্ট পোর্টাল v1.0</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            প্রজেক্ট স্ট্যাটাস পোর্টাল লগইন
          </h2>
          <p className="text-xs text-slate-500">
            আপনার প্রজেক্টের মাইলস্টোন ও ডেলিভারেবলস দেখতে লগইন করুন।
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              ক্লায়েন্ট ইমেইল
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@company.com"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              প্রজেক্ট অ্যাক্সেস কোড
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 outline-none transition-all"
              />
            </div>
          </div>

          {loginError && (
            <div className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-brand-600 to-sky-600 hover:from-brand-700 hover:to-sky-700 text-white shadow-md shadow-brand-500/25 transition-all cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>যাচাই করা হচ্ছে...</span>
              </>
            ) : (
              <>
                <span>ড্যাশবোর্ডে প্রবেশ করুন</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {onBackToAnalyzer && (
          <button
            type="button"
            onClick={onBackToAnalyzer}
            className="w-full mt-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            ← মূল URL Analyzer-এ ফিরে যান
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Client Project Banner */}
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-200/90 p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                API Connected • লাইভ স্ট্যাটাস
              </span>
              <span className="text-xs text-slate-500 font-medium">
                ক্লায়েন্ট: <strong className="text-slate-800">{email}</strong>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              prostutibd.com — প্রজেক্ট প্রগ্রেস ও ডেলিভারেবলস
            </h2>
          </div>

          <div className="flex items-center gap-2 relative">
            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsNotifOpen((prev) => !prev)}
                className="relative p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                title="নোটিফিকেশন"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-30 p-3 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-slate-800">নোটিফিকেশন ({unreadCount} নতুন)</span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllRead}
                        className="text-[11px] font-bold text-brand-600 hover:text-brand-700 cursor-pointer"
                      >
                        সব পঠিত করুন
                      </button>
                    )}
                  </div>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2 rounded-xl text-xs border ${
                          n.unread ? 'bg-brand-50/60 border-brand-200/80' : 'bg-slate-50 border-slate-100'
                        }`}
                      >
                        <div className="font-semibold text-slate-800">{n.title}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {onBackToAnalyzer && (
              <button
                type="button"
                onClick={onBackToAnalyzer}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                URL Analyzer
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsLoggedIn(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>

        {/* Overall Progress Meter */}
        <div className="pt-5 space-y-2">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
            <span className="text-slate-700 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-brand-600" />
              সামগ্রিক প্রজেক্ট অগ্রগতি (Overall Completion)
            </span>
            <span className="text-brand-700">৭৬% সম্পন্ন</span>
          </div>
          <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-600 via-sky-500 to-emerald-500 rounded-full transition-all"
              style={{ width: '76%' }}
            />
          </div>
        </div>
      </div>

      {/* Recent Updates & File Activity Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-brand-600" />
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Recent Updates &amp; ফাইল অ্যাক্টিভিটি
            </h3>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            লাইভ টাইমলাইন
          </span>
        </div>

        <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-1.5 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-slate-200">
          {recentUpdates.map((item) => (
            <div key={item.id} className="relative">
              <span
                className={`absolute -left-[19px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white ${
                  item.type === 'file'
                    ? 'bg-sky-500'
                    : item.type === 'comment'
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-slate-50/70 border border-slate-100 rounded-xl px-3.5 py-2.5">
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800">{item.title}</div>
                  <div className="text-[11px] text-slate-500">আপডেট: {item.actor}</div>
                </div>
                <span className="text-[11px] font-semibold text-slate-400 shrink-0">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MILESTONES.map((m) => (
          <div
            key={m.id}
            className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-extrabold">
                  {m.id}
                </span>
                {m.status === 'completed' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    সম্পন্ন
                  </span>
                )}
                {m.status === 'in_progress' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-[11px] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    চলমান ({m.progress}%)
                  </span>
                )}
                {m.status === 'pending' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    অপেক্ষমাণ
                  </span>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                {m.title}
              </h3>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    m.status === 'completed'
                      ? 'bg-emerald-500'
                      : m.status === 'in_progress'
                      ? 'bg-sky-500'
                      : 'bg-amber-400'
                  }`}
                  style={{ width: `${m.progress}%` }}
                />
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  ডেলিভারেবলস:
                </div>
                {m.deliverables.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <FileCheck2 className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              {/* Action: Download PDF */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(m)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-50 hover:bg-brand-100 text-brand-700 border border-brand-200 transition-colors cursor-pointer"
                >
                  {downloadedId === m.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>PDF প্রস্তুত!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>ডাউনলোড PDF</span>
                    </>
                  )}
                </button>
              </div>

              {/* Feedback / Comment Section */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                  <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                  <span>ক্লায়েন্ট ফিডব্যাক ({(commentsByMilestone[m.id] || []).length})</span>
                </div>

                {(commentsByMilestone[m.id] || []).length > 0 && (
                  <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                    {(commentsByMilestone[m.id] || []).map((c, idx) => (
                      <div key={idx} className="text-[11px] bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5 flex items-start justify-between gap-2">
                        <span className="text-slate-700">{c.text}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">{c.time}</span>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={(e) => handleAddComment(m.id, e)} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={commentInputs[m.id] || ''}
                    onChange={(e) => setCommentInputs((prev) => ({ ...prev, [m.id]: e.target.value }))}
                    placeholder="মতামত লিখুন..."
                    className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center p-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white transition-colors cursor-pointer shrink-0"
                    title="মতামত পাঠান"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                টার্গেট: <strong className="text-slate-700">{m.dueDate}</strong>
              </span>
              <span className="font-bold text-brand-700 inline-flex items-center gap-1">
                বিস্তারিত <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}