import React, { useState } from "react";
import { ProofreadResponse, ProofreadFocus } from "../types";
import { 
  BookOpen, 
  Sparkles, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  HelpCircle,
  FileText,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  RotateCcw
} from "lucide-react";

interface DraftProofreaderProps {
  data: ProofreadResponse | null;
  loading: boolean;
  onProofread: (draft: string, focus: ProofreadFocus) => void;
  draftInput: string;
  setDraftInput: (val: string) => void;
  focusInput: ProofreadFocus;
  setFocusInput: (focus: ProofreadFocus) => void;
}

export default function DraftProofreader({
  data,
  loading,
  onProofread,
  draftInput,
  setDraftInput,
  focusInput,
  setFocusInput,
}: DraftProofreaderProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [selectedImprovement, setSelectedImprovement] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftInput.trim() === "") return;
    onProofread(draftInput, focusInput);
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
    const utterance = new SpeechSynthesisUtterance(text.trim());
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

  // Helper to count words
  const countWords = (text: string) => {
    if (!text || text.trim() === "") return 0;
    return text.trim().split(/\s+/).length;
  };

  return (
    <div className="space-y-8">
      {/* Search Form Card */}
      <div className="bg-white rounded-sm border border-slate-200 shadow-sm p-6 md:p-8">
        <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center space-x-2">
          <BookOpen className="h-5 w-5 text-blue-600" />
          <span>原稿の入力と添削スタイルの選択</span>
        </h2>
        <p className="text-xs text-slate-500 mb-6 font-mono uppercase tracking-wider">
          STATUS: READY TO REVIEW
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                英語プレゼンテーションの原稿 (英語)
              </label>
              <div className="text-xs font-mono text-slate-400">
                {countWords(draftInput)} WORDS
              </div>
            </div>
            <textarea
              value={draftInput}
              onChange={(e) => setDraftInput(e.target.value)}
              placeholder="ここに英語の原稿を入力または貼り付けてください。&#10;例: Hello, today I want to talk about remote work. Remote work is very good..."
              rows={8}
              className="w-full px-4 py-3 rounded-sm border border-slate-300 text-sm font-sans focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition placeholder:text-slate-400 leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              重視する添削・校正のスタイル
            </label>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setFocusInput("general")}
                className={`flex flex-col text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  focusInput === "general"
                    ? "border-blue-600 bg-blue-50/30"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1">
                  標準 polish (王道)
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  文法・語彙を自然なものに修正し、全体の聞きやすさをバランス良く向上させます。
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFocusInput("formal")}
                className={`flex flex-col text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  focusInput === "formal"
                    ? "border-blue-600 bg-blue-50/30"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1">
                  アカデミック / フォーマル
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  客観的で引き締まった表現へ。学会発表やビジネス交渉に最適な格調高い文章へ。
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFocusInput("concise")}
                className={`flex flex-col text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  focusInput === "concise"
                    ? "border-blue-600 bg-blue-50/30"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1">
                  簡潔 / シンプル
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  一文を短くし、冗長さを排除。聴衆が一回で理解しやすい口頭発表向けの英文に。
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFocusInput("persuasive")}
                className={`flex flex-col text-left p-4 rounded-sm border transition-all duration-200 cursor-pointer ${
                  focusInput === "persuasive"
                    ? "border-blue-600 bg-blue-50/30"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1">
                  説得力 / インパクト
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  能動態を多用し、感情に訴える言葉づかいで、聞き手を惹きつける力強い表現へ。
                </span>
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || draftInput.trim() === ""}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 px-6 rounded-sm shadow-md transition-all duration-150 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>AIによる高度な英文添削を実行中... (約10〜15秒かかります)</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>原稿を左右並列比較で添削する</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-100 h-80 rounded-sm" />
            <div className="bg-slate-100 h-80 rounded-sm" />
          </div>
          <div className="bg-slate-100 h-40 rounded-sm" />
        </div>
      )}

      {/* Results Display */}
      {data && !loading && (
        <div className="space-y-8 animate-fadeIn">
          {/* Double Column Display: Left=Original, Right=Revised */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Original Column */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  元の原稿 / Original Draft
                </h3>
                <span className="text-xs bg-slate-200 px-2.5 py-1 rounded-md font-mono text-slate-700 font-semibold uppercase">
                  {countWords(draftInput)} Words
                </span>
              </div>
              <div className="flex-1 bg-white border border-slate-200 p-6 md:p-8 shadow-xs rounded-2xl min-h-[250px] relative">
                <p className="text-base leading-relaxed text-slate-800 font-serif whitespace-pre-wrap select-all font-medium">
                  {draftInput}
                </p>
                <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                  <button
                    onClick={() => speak(draftInput)}
                    className="p-2 bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg transition text-xs flex items-center space-x-1 cursor-pointer"
                    title="元原稿の発音を聞く"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span className="font-mono text-xs">Listen Original</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Revised Column */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-700 flex items-center space-x-1.5">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span>校正・ブラッシュアップ原稿 / Refined Suggestion</span>
                </h3>
                <span className="text-xs bg-blue-100 px-2.5 py-1 rounded-md font-mono text-blue-700 font-semibold uppercase">
                  {countWords(data.revisedText)} Words
                </span>
              </div>
              <div className="flex-1 bg-white border border-blue-200 p-6 md:p-8 shadow-xs rounded-2xl relative min-h-[250px] flex flex-col justify-between">
                <div>
                  <p className="text-base leading-relaxed text-slate-950 font-serif whitespace-pre-wrap select-all font-bold">
                    {data.revisedText}
                  </p>
                </div>
                
                <div className="mt-8 pt-5 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-wider">
                    ★ {focusInput === "general" ? "一般推奨" : focusInput === "formal" ? "フォーマル" : focusInput === "concise" ? "シンプル" : "高インパクト"}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => speakingText === data.revisedText ? stopSpeaking() : speak(data.revisedText)}
                      className={`p-2 border rounded-lg transition text-xs flex items-center space-x-1.5 cursor-pointer ${
                        speakingText === data.revisedText
                          ? "bg-rose-50 border-rose-200 text-rose-600"
                          : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {speakingText === data.revisedText ? (
                        <>
                          <VolumeX className="h-4 w-4 animate-pulse" />
                          <span className="font-mono text-xs font-bold">停止</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-4 w-4" />
                          <span className="font-mono text-xs font-bold">スピーチ再生</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => copyToClipboard(data.revisedText)}
                      className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition text-xs flex items-center space-x-1.5 cursor-pointer font-bold"
                    >
                      {copiedText === data.revisedText ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>コピーしました</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>原稿をコピー</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* General Feedback Summary Banner */}
          <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl border border-slate-850 shadow-lg">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">
              全体評価 & アドバイス / Comprehensive Feedback
            </h4>
            <p className="text-base text-slate-200 leading-relaxed whitespace-pre-line font-sans font-medium">
              {data.generalFeedback}
            </p>
          </div>

          {/* Details on Specific Improvements & Corrections */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
              <AlertCircle className="h-4.5 w-4.5 text-blue-600" />
              <span>個別添削ポイント & 理由説明 / Key Corrections</span>
            </h4>
            <p className="text-xs text-slate-500">
              各変更箇所の詳細と「なぜそのように修正するべきなのか」の教育的な解説です。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.improvements.map((improvement, index) => {
                const catColors = 
                  improvement.category === "grammar" ? { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", label: "文法修正" } :
                  improvement.category === "expression" ? { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", label: "表現洗練" } :
                  improvement.category === "tone" ? { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "トーン調整" } :
                  { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200", label: "その他" };

                return (
                  <div 
                    key={index}
                    className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-slate-300 hover:shadow-xs transition duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Title & Category Label */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-mono text-slate-400">
                          POINT #{index + 1}
                        </span>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${catColors.bg} ${catColors.text} ${catColors.border}`}>
                          {catColors.label}
                        </span>
                      </div>

                      {/* Before / After comparisons */}
                      <div className="space-y-3">
                        <div className="p-3 bg-rose-50/40 border-l-3 border-rose-400 rounded-r-lg">
                          <span className="block text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">
                            元表現 (Original)
                          </span>
                          <p className="text-sm font-serif text-slate-700 leading-relaxed select-all">
                            "{improvement.original}"
                          </p>
                        </div>

                        <div className="p-3 bg-emerald-50/40 border-l-3 border-emerald-400 rounded-r-lg">
                          <span className="block text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
                            修正後 (Revised)
                          </span>
                          <p className="text-sm md:text-base font-serif font-bold text-slate-950 leading-relaxed select-all">
                            "{improvement.revised}"
                          </p>
                        </div>
                      </div>

                      {/* Explanation of "Why" */}
                      <div className="pt-3 border-t border-slate-100">
                        <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                          理由・変更すべき意義 (Explanation)
                        </span>
                        <p className="text-sm text-slate-800 leading-relaxed font-sans font-medium">
                          {improvement.explanation}
                        </p>
                      </div>
                    </div>

                    {/* Speech Utility for specific sentence */}
                    <div className="flex justify-end pt-4 border-t border-slate-100/60 mt-4">
                      <button
                        type="button"
                        onClick={() => speakingText === improvement.revised ? stopSpeaking() : speak(improvement.revised)}
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-sm border flex items-center space-x-1.5 transition cursor-pointer ${
                          speakingText === improvement.revised
                            ? "bg-rose-50 border-rose-200 text-rose-600"
                            : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        {speakingText === improvement.revised ? (
                          <>
                            <VolumeX className="h-3 w-3 animate-ping" />
                            <span>音声停止</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" />
                            <span>修正文を発音</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vocabulary Upgrades recommendations */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
              <TrendingUp className="h-4.5 w-4.5 text-blue-600" />
              <span>ワンランク上の表現アップグレード / Vocabulary Upgrades</span>
            </h4>
            <p className="text-xs text-slate-500">
              プレゼンで使うとより説得力が増し、知的に聞こえる単語やフレーズの言い換え提案です。
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.vocabularyUpgrades.map((item, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/60 p-5 rounded-xl shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                        <span className="text-xs font-bold font-mono text-slate-400">UPGRADE #{idx+1}</span>
                        <span className="text-xs bg-indigo-50 text-indigo-700 font-extrabold px-2.5 py-0.5 rounded-md border border-indigo-100">
                          語彙力向上
                        </span>
                      </div>

                      <div className="flex items-center justify-center space-x-3 py-3 mb-3 bg-slate-50 rounded-lg border border-slate-100">
                        <span className="text-sm line-through text-slate-400 font-serif font-medium">{item.originalWord}</span>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                        <span className="text-base font-extrabold text-indigo-600 font-serif">{item.recommendedWord}</span>
                      </div>

                      <p className="text-sm text-slate-800 leading-relaxed font-sans font-medium mb-4">
                        {item.reason}
                      </p>
                    </div>

                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => speak(item.recommendedWord)}
                        className="p-1 bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-sm transition cursor-pointer"
                        title="アップグレード単語の発音を聞く"
                      >
                        <Volume2 className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => copyToClipboard(item.recommendedWord)}
                        className="p-1 bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-sm transition cursor-pointer"
                        title="コピー"
                      >
                        {copiedText === item.recommendedWord ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
