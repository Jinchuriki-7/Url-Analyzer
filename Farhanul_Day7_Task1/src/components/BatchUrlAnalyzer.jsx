import React, { useState, useRef } from 'react';
import {
  Layers,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  FileText
} from 'lucide-react';
import { generateAnalysisForUrl } from '../data/sampleData';

const SAMPLE_BATCH_URLS = [
  'https://prostutibd.com/',
  'https://github.com',
  'https://developer.mozilla.org',
  'https://tailwindcss.com',
  'https://invalid-domain-test'
];

function validateSingleUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: false, error: 'URL খালি রাখা যাবে না' };
  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProto);
    if (!parsed.hostname.includes('.') || parsed.hostname.length < 4) {
      return { valid: false, error: 'সঠিক ডোমেইন নাম দিন (যেমন: example.com)' };
    }
    if (parsed.hostname.includes('invalid-domain-test')) {
      return { valid: false, error: 'হোস্ট পাওয়া যায়নি (DNS Resolution Failed)' };
    }
    return { valid: true, normalized: withProto };
  } catch {
    return { valid: false, error: 'অবৈধ URL ফরম্যাট' };
  }
}

export default function BatchUrlAnalyzer({ onOpenSingleReport }) {
  const [rawInput, setRawInput] = useState(SAMPLE_BATCH_URLS.join('\n'));
  const [isScanning, setIsScanning] = useState(false);
  const [overallProgress, setOverallProgress] = useState(0);
  const [batchResults, setBatchResults] = useState([]);
  const [inputError, setInputError] = useState('');
  const cancelRef = useRef(false);

  const parsedLines = rawInput
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const handleLoadSample = () => {
    if (isScanning) return;
    setRawInput(SAMPLE_BATCH_URLS.join('\n'));
    setInputError('');
    setBatchResults([]);
    setOverallProgress(0);
  };

  const handleReset = () => {
    cancelRef.current = true;
    setIsScanning(false);
    setRawInput('');
    setInputError('');
    setBatchResults([]);
    setOverallProgress(0);
  };

  const handleStartBatch = async () => {
    if (isScanning) return;
    if (parsedLines.length === 0) {
      setInputError('অন্তত ১টি এবং সর্বোচ্চ ৫টি ওয়েবসাইট URL দিন।');
      return;
    }
    if (parsedLines.length > 5) {
      setInputError(`আপনি ${parsedLines.length}টি URL দিয়েছেন। একসাথে সর্বোচ্চ ৫টি URL অডিট করা যাবে।`);
      return;
    }

    setInputError('');
    cancelRef.current = false;
    setIsScanning(true);
    setOverallProgress(0);

    const initialItems = parsedLines.map((url, idx) => ({
      id: idx + 1,
      url,
      status: 'pending', // 'pending' | 'scanning' | 'success' | 'error'
      score: null,
      loadTime: null,
      errorMsg: '',
      data: null
    }));

    setBatchResults(initialItems);

    for (let i = 0; i < initialItems.length; i++) {
      if (cancelRef.current) break;

      setBatchResults((prev) =>
        prev.map((item, idx) => (idx === i ? { ...item, status: 'scanning' } : item))
      );

      await new Promise((r) => setTimeout(r, 650));
      if (cancelRef.current) break;

      const check = validateSingleUrl(initialItems[i].url);

      if (!check.valid) {
        setBatchResults((prev) =>
          prev.map((item, idx) =>
            idx === i
              ? { ...item, status: 'error', errorMsg: check.error }
              : item
          )
        );
      } else {
        const analysis = generateAnalysisForUrl(check.normalized);
        const ttfbMetric = analysis.performance?.metrics?.find((m) => m.name.includes('TTFB'));
        setBatchResults((prev) =>
          prev.map((item, idx) =>
            idx === i
              ? {
                  ...item,
                  status: 'success',
                  score: typeof analysis.seoScore === 'object' ? analysis.seoScore.overall : (analysis.seoScore || 85),
                  loadTime: ttfbMetric?.value || analysis.status?.responseTime || '310ms',
                  data: analysis
                }
              : item
          )
        );
      }

      setOverallProgress(Math.round(((i + 1) / initialItems.length) * 100));
    }

    setIsScanning(false);
  };

  const successCount = batchResults.filter((r) => r.status === 'success').length;
  const errorCount = batchResults.filter((r) => r.status === 'error').length;
  const avgScore =
    successCount > 0
      ? Math.round(
          batchResults
            .filter((r) => r.status === 'success')
            .reduce((acc, r) => acc + (r.score || 0), 0) / successCount
        )
      : 0;

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/90 p-5 sm:p-7 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>ব্যাচ URL অডিট (সর্বোচ্চ ৫টি URL)</span>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            একসাথে একাধিক ওয়েবসাইট/পেজ অডিট করুন
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            প্রতি লাইনে একটি করে সর্বোচ্চ ৫টি URL দিন এবং রিয়েল-টাইম প্রগ্রেস ও এরর স্ট্যাটাস দেখুন।
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadSample}
          disabled={isScanning}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer self-start sm:self-auto disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>৫টি স্যাম্পল URL লোড</span>
        </button>
      </div>

      {/* Textarea Input */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="batch-urls" className="text-xs font-bold text-slate-700">
            টার্গেট URL তালিকা (প্রতি লাইনে ১টি)
          </label>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
              parsedLines.length > 5
                ? 'bg-rose-100 text-rose-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {parsedLines.length} / 5 URLs
          </span>
        </div>

        <textarea
          id="batch-urls"
          rows={5}
          value={rawInput}
          onChange={(e) => {
            setRawInput(e.target.value);
            if (inputError) setInputError('');
          }}
          disabled={isScanning}
          placeholder={'https://prostutibd.com/\nhttps://github.com\nhttps://example.com'}
          className={`w-full p-3.5 text-xs sm:text-sm font-mono text-slate-800 bg-slate-50/80 focus:bg-white rounded-xl border outline-none transition-all ${
            inputError
              ? 'border-rose-400 focus:ring-4 focus:ring-rose-500/15'
              : 'border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15'
          } ${isScanning ? 'opacity-70 cursor-not-allowed' : ''}`}
        />

        {inputError && (
          <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2 rounded-xl">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{inputError}</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleStartBatch}
          disabled={isScanning}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 transition-all cursor-pointer disabled:opacity-60"
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>ব্যাচ অডিট চলছে... ({overallProgress}%)</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>ব্যাচ অডিট শুরু করুন</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>রিসেট</span>
        </button>
      </div>

      {/* Overall Progress Bar */}
      {batchResults.length > 0 && (
        <div className="pt-2 space-y-4 border-t border-slate-100">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700">সামগ্রিক ব্যাচ অগ্রগতি</span>
              <span className="text-brand-700">{overallProgress}% সম্পন্ন</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-600 via-sky-500 to-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>

          {/* Summary KPIs when finished or partial */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <div className="text-lg font-extrabold text-slate-900">{batchResults.length}</div>
              <div className="text-[11px] font-semibold text-slate-500">মোট URL</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-center">
              <div className="text-lg font-extrabold text-emerald-700">{successCount}</div>
              <div className="text-[11px] font-semibold text-emerald-700">সফল অডিট</div>
            </div>
            <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/80 text-center">
              <div className="text-lg font-extrabold text-rose-700">{errorCount}</div>
              <div className="text-[11px] font-semibold text-rose-700">ত্রুটিপূর্ণ</div>
            </div>
            <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200/80 text-center">
              <div className="text-lg font-extrabold text-sky-700">{avgScore}/100</div>
              <div className="text-[11px] font-semibold text-sky-700">গড় SEO স্কোর</div>
            </div>
          </div>

          {/* Individual URL Status Cards */}
          <div className="space-y-2">
            {batchResults.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-all ${
                  item.status === 'error'
                    ? 'bg-rose-50/50 border-rose-200'
                    : item.status === 'success'
                    ? 'bg-emerald-50/30 border-emerald-200/80'
                    : item.status === 'scanning'
                    ? 'bg-brand-50/50 border-brand-200'
                    : 'bg-slate-50/60 border-slate-200'
                }`}
              >
                <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                  {item.status === 'pending' && <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5 sm:mt-0" />}
                  {item.status === 'scanning' && <Loader2 className="w-4 h-4 text-brand-600 animate-spin shrink-0 mt-0.5 sm:mt-0" />}
                  {item.status === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />}
                  {item.status === 'error' && <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5 sm:mt-0" />}

                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      #{item.id} {item.url}
                    </div>
                    {item.status === 'error' && (
                      <div className="text-[11px] font-semibold text-rose-600 mt-0.5">
                        ত্রুটি: {item.errorMsg}
                      </div>
                    )}
                    {item.status === 'success' && (
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        SEO স্কোর: <strong className="text-emerald-700">{item.score}/100</strong> • TTFB: {item.loadTime}
                      </div>
                    )}
                    {item.status === 'scanning' && (
                      <div className="text-[11px] font-semibold text-brand-600 mt-0.5">
                        DOM, SSL ও পারফরম্যান্স যাচাই হচ্ছে...
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.status === 'success' && onOpenSingleReport && (
                    <button
                      type="button"
                      onClick={() => onOpenSingleReport(item.url, item.data)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>রিপোর্ট দেখুন</span>
                    </button>
                  )}
                  {item.status === 'error' && (
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-100 text-rose-700">
                      ব্যর্থ
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}