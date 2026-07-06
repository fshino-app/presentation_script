import React, { useState } from "react";
import { SentenceCheckResponse } from "../types";
import { 
  CheckSquare, 
  HelpCircle, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  AlertCircle, 
  ArrowRight,
  Sparkles
} from "lucide-react";

interface SentenceCheckerProps {
  data: SentenceCheckResponse | null;
  loading: boolean;
  onCheck: (sentence: string) => void;
  sentenceInput: string;
  setSentenceInput: (val: string) => void;
}

export default function SentenceChecker({
  data,
  loading,
  onCheck,
  sentenceInput,
  setSentenceInput,
}: SentenceCheckerProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sentenceInput.trim() === "") return;
    onCheck(sentenceInput);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis) {
      alert("お使いのブラウザは音声合成に対応していません。");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    utterance.onstart = () => setSpeakingText(text);
    utterance.onend = () => setSpeakingText(null);
    utterance.onerror = () => setSpeakingText(null);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setSpeakingText(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center space-x-2">
          <CheckSquare className="h-5 w-5 text-blue-600" />
          <span>文章構成ツール（文構造・文法チェッカー）</span>
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          あなたが作成した短めの英語の文（一文〜二文程度）をチェックします。文法ミスや、よりプレゼンテーションに相応しい自然な表現、その理由を簡潔にフィードバックします。
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              チェックしたい英文（1〜2文）
            </label>
            <textarea
              value={sentenceInput}
              onChange={(e) => setSentenceInput(e.target.value)}
              placeholder="例: I want to tell you about our new project because it is very exciting."
              className="w-full h-24 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder:text-slate-400 resize-none"
              maxLength={300}
            />
            <div className="flex justify-between items-center mt-1">
              <span className="text-[10px] text-slate-400">※ 最大300文字。短い文の推敲に最適です。</span>
              <span className="text-[10px] text-slate-400">{sentenceInput.length}/300</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || sentenceInput.trim() === ""}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-lg shadow-blue-600/15 transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>文章を解析中...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>文章をチェックする</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-100 h-40 rounded-2xl" />
            <div className="bg-slate-100 h-40 rounded-2xl" />
          </div>
          <div className="bg-slate-100 h-32 rounded-2xl" />
        </div>
      )}

      {/* Results Display */}
      {data && !loading && (
        <div className="space-y-6 animate-fadeIn">
          {/* Comparison Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Original Sentence */}
            <div className="bg-rose-50/40 rounded-2xl border border-rose-100 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-bl-xl border-l border-b border-rose-200">
                元の文章
              </div>
              <div className="flex items-center space-x-2 text-rose-700 font-bold text-sm mb-3">
                <AlertCircle className="h-4.5 w-4.5" />
                <span>Original</span>
              </div>
              <p className="text-base font-semibold text-slate-800 font-mono leading-relaxed bg-white/60 rounded-xl p-4 border border-rose-50/50 min-h-[4rem] select-all">
                {data.originalSentence}
              </p>
            </div>

            {/* Corrected Sentence */}
            <div className="bg-emerald-50/40 rounded-2xl border border-emerald-100 p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-bl-xl border-l border-b border-emerald-200">
                推奨される修正案
              </div>
              <div className="flex items-center space-x-2 text-emerald-700 font-bold text-sm mb-3">
                <Check className="h-4.5 w-4.5" />
                <span>Corrected / Recommended</span>
              </div>
              <p className="text-base font-bold text-slate-950 font-mono leading-relaxed bg-white/85 rounded-xl p-4 border border-emerald-50 min-h-[4rem] select-all">
                {data.correctedSentence}
              </p>

              {/* Action utilities */}
              <div className="flex items-center justify-end space-x-2 mt-4">
                <button
                  type="button"
                  onClick={() => speakingText === data.correctedSentence ? stopSpeaking() : speak(data.correctedSentence)}
                  className={`p-2 rounded-lg border text-xs flex items-center space-x-1.5 cursor-pointer transition ${
                    speakingText === data.correctedSentence
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {speakingText === data.correctedSentence ? (
                    <>
                      <VolumeX className="h-3.5 w-3.5" />
                      <span>停止</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>発音を聞く</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => copyToClipboard(data.correctedSentence)}
                  className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs flex items-center space-x-1.5 cursor-pointer transition"
                >
                  {copiedText === data.correctedSentence ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-600">コピーしました</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>コピー</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Explanation Card */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8">
            <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center space-x-2">
              <HelpCircle className="h-4.5 w-4.5 text-blue-600" />
              <span>簡潔な解説と改善のポイント</span>
            </h3>
            <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-white rounded-xl p-4 border border-slate-100 shadow-2xs font-medium">
              {data.explanation}
            </p>
          </div>

          {/* Alternatives Cards */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2 pl-1">
              <ArrowRight className="h-4.5 w-4.5 text-blue-600" />
              <span>シチュエーションに応じた別の表現オプション</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.alternatives.map((alt, idx) => {
                const isSpeakingAlt = speakingText === alt.sentence;
                return (
                  <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:shadow-xs transition duration-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          Option {idx + 1}
                        </span>
                        <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100 font-semibold">
                          {alt.nuance}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 font-mono leading-relaxed bg-slate-50/50 rounded-lg p-3 border border-slate-100 select-all mb-4">
                        {alt.sentence}
                      </p>
                    </div>

                    <div className="flex items-center justify-end space-x-2">
                      <button
                        type="button"
                        onClick={() => isSpeakingAlt ? stopSpeaking() : speak(alt.sentence)}
                        className={`p-1.5 rounded-md border text-[10px] flex items-center space-x-1 cursor-pointer transition ${
                          isSpeakingAlt
                            ? "bg-rose-50 border-rose-200 text-rose-600"
                            : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {isSpeakingAlt ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                        <span>発音</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(alt.sentence)}
                        className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-500 hover:text-slate-800 text-[10px] flex items-center space-x-1 cursor-pointer transition"
                      >
                        {copiedText === alt.sentence ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>コピー済</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>コピー</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
