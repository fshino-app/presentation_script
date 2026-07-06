import React, { useState } from "react";
import { PresentationStructureResponse, PresentationStyle } from "../types";
import { 
  Sparkles, 
  Copy, 
  Check, 
  Volume2, 
  HelpCircle, 
  ArrowRight, 
  BookOpen, 
  Layers, 
  MessageSquare,
  VolumeX,
  Info
} from "lucide-react";

interface StructurePlannerProps {
  data: PresentationStructureResponse | null;
  loading: boolean;
  onGenerate: (topic: string, style: PresentationStyle, level: 1 | 2 | 3, stance: string) => void;
  topicInput: string;
  setTopicInput: (val: string) => void;
  styleInput: PresentationStyle;
  setStyleInput: (style: PresentationStyle) => void;
  englishLevelInput: 1 | 2 | 3;
  setEnglishLevelInput: (level: 1 | 2 | 3) => void;
  stanceInput: string;
  setStanceInput: (val: string) => void;
}

export default function StructurePlanner({
  data,
  loading,
  onGenerate,
  topicInput,
  setTopicInput,
  styleInput,
  setStyleInput,
  englishLevelInput,
  setEnglishLevelInput,
  stanceInput,
  setStanceInput,
}: StructurePlannerProps) {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topicInput.trim() === "") return;
    onGenerate(topicInput, styleInput, englishLevelInput, stanceInput);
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

    // Stop current speech if any
    window.speechSynthesis.cancel();

    // Clean text of placeholders like [...] or / to read better
    const cleanedText = text
      .replace(/\[\.\.\.\]/g, "something")
      .replace(/\[.*?\]/g, "something")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = "en-US";
    utterance.rate = 0.85; // slightly slower for presentation clarity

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
      {/* Search Form Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h2 className="text-lg font-bold text-slate-900 mb-2 flex items-center space-x-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <span>プレゼンテーションのトピックを入力</span>
        </h2>
        <p className="text-xs text-slate-500 mb-6">
          あなたが発表したいことや論じたいテーマを入力してください。AIが適切な英語プレゼンの論理構成案と表現を組み立てます。
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                プレゼンテーションのテーマ / トピック (英語・日本語どちらでも可)
              </label>
              <input
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="例: The benefits of meditation (瞑想の科学的効果), Why we should reduce plastic waste..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder:text-slate-400"
                maxLength={150}
              />
            </div>

            <div className="md:col-span-4">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                使用する英語のレベル
              </label>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {([1, 2, 3] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setEnglishLevelInput(lvl)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition duration-150 cursor-pointer ${
                      englishLevelInput === lvl
                        ? "bg-white text-blue-600 shadow-xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Level {lvl}
                  </button>
                ))}
              </div>
              <div className="text-[10px] text-slate-400 mt-1.5 px-1 leading-normal">
                {englishLevelInput === 1 && "Level 1: 初級・シンプルな分かりやすい英語表現"}
                {englishLevelInput === 2 && "Level 2: 中級・標準的で自然なプレゼン英語表現"}
                {englishLevelInput === 3 && "Level 3: 上級・洗練された知的な英語表現"}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>あなたの立場・主張（オプション / 任意）</span>
              <span className="text-[10px] text-slate-400 font-normal">特定の主張をサポートしたい場合に指定</span>
            </label>
            <input
              type="text"
              value={stanceInput}
              onChange={(e) => setStanceInput(e.target.value)}
              placeholder="例: 人工知能の発展は雇用の代替だけでなく新しい職を生み出すため前向きに捉えるべき"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder:text-slate-400"
              maxLength={150}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">
              構成の展開スタイル
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setStyleInput("standard")}
                className={`flex flex-col text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                  styleInput === "standard"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/10"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1 flex items-center space-x-1">
                  <Layers className={`h-4 w-4 ${styleInput === "standard" ? "text-blue-600" : "text-slate-400"}`} />
                  <span>① 標準・説得型</span>
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  意見の主張に続き、2つの明確な理由、根拠・具体例を論理的に展開し、結論にまとめるオーソドックスで強力なスピーチ構成です。
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStyleInput("problem-solution")}
                className={`flex flex-col text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                  styleInput === "problem-solution"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/10"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1 flex items-center space-x-1">
                  <HelpCircle className={`h-4 w-4 ${styleInput === "problem-solution" ? "text-blue-600" : "text-slate-400"}`} />
                  <span>② 問題解決型</span>
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  現状の深刻な課題（問題提起）から始まり、その原因分析、具体的な解決策の提示、解決後の明るい見通し（ベネフィット）を示す構成です。
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStyleInput("comparison")}
                className={`flex flex-col text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                  styleInput === "comparison"
                    ? "border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/10"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-xs font-bold text-slate-900 mb-1 flex items-center space-x-1">
                  <ArrowRight className={`h-4 w-4 ${styleInput === "comparison" ? "text-blue-600" : "text-slate-400"}`} />
                  <span>③ 比較対照型</span>
                </span>
                <span className="text-[11px] text-slate-500 leading-relaxed">
                  二つの異なる手法や考え方を客観的に挙げ、それぞれの長所（Pros）と短所（Cons）を詳細に比較した上で、推奨する選択肢を結論付ける構成です。
                </span>
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || topicInput.trim() === ""}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 px-6 rounded-xl shadow-lg shadow-blue-600/15 transition-all duration-150 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>AI構成パッケージを作成中... (約10〜15秒かかります)</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>構成案と英語表現を自動生成</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-6 animate-pulse">
          <div className="bg-slate-100 h-28 rounded-2xl" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-100 h-96 rounded-2xl" />
            <div className="bg-slate-100 h-96 rounded-2xl" />
          </div>
        </div>
      )}

      {/* Results Package Display */}
      {data && !loading && (
        <div className="space-y-8 animate-fadeIn">
          {/* Suggested Title & Overview Banner */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl text-white p-6 md:p-8 shadow-lg shadow-indigo-600/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <span className="bg-white/10 backdrop-blur-md text-[11px] font-bold text-white px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                Suggested Title Idea
              </span>
              <button
                onClick={() => copyToClipboard(data.suggestedTitle)}
                className="text-white/80 hover:text-white flex items-center space-x-1 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition text-xs cursor-pointer"
              >
                {copiedText === data.suggestedTitle ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span className="text-emerald-300">コピーしました</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>コピー</span>
                  </>
                )}
              </button>
            </div>
            <h3 className="text-xl md:text-3xl font-extrabold tracking-tight leading-snug drop-shadow-sm font-sans">
              "{data.suggestedTitle}"
            </h3>
            <p className="mt-4 text-xs md:text-sm text-blue-100 leading-relaxed max-w-4xl border-t border-white/10 pt-4">
              <span className="font-semibold text-white">対象トピック:</span> {data.topic} 
              <span className="mx-2">|</span> 
              <span className="font-semibold text-white">構成スタイル:</span> {
                styleInput === "standard" ? "標準・説得型" : styleInput === "problem-solution" ? "問題解決型" : "比較対照型"
              }
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Timeline / Steps of Structure (Left Column: Span 8) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center space-x-2 pb-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <h4 className="text-lg font-bold text-slate-900">ストーリーボード（章立て・構成案）</h4>
              </div>

              {/* Vertical Timeline wrapper */}
              <div className="relative pl-6 border-l-2 border-slate-200 space-y-8">
                {data.structure.map((step) => {
                  const isCurrentSpeaking = speakingText && step.usefulPhrases.some(p => p.english === speakingText);
                  return (
                    <div key={step.stepNumber} className="relative group">
                      {/* Timeline Bullet Dot */}
                      <span className="absolute -left-[31px] top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs ring-4 ring-white shadow-sm">
                        {step.stepNumber}
                      </span>

                      {/* Timeline Step Content Card */}
                      <div className="bg-white rounded-xl border border-slate-200 p-5 md:p-6 shadow-xs transition hover:shadow-sm duration-200">
                        {/* Step title and goals */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                          <h5 className="text-base font-bold text-slate-950">
                            {step.sectionName}
                          </h5>
                          <span className="bg-blue-50 text-xs font-bold text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                            ゴール: {step.purpose}
                          </span>
                        </div>

                        {/* Details guidance */}
                        <div className="bg-slate-50/60 rounded-lg p-4 border border-slate-100 mb-5">
                          <span className="block text-xs font-bold text-slate-600 mb-2">
                            展開すべき話の内容・思考ヒント:
                          </span>
                          <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                            {step.details}
                          </p>
                        </div>

                        {/* Key Expressions (Phrases) */}
                        <div className="space-y-4">
                          <span className="block text-xs font-bold text-slate-600">
                            そのまま使える英語表現パターン（テンプレート）:
                          </span>
                          <div className="grid grid-cols-1 gap-3">
                            {step.usefulPhrases.map((phrase, pIdx) => {
                              const isSpeakingThis = speakingText === phrase.english;
                              return (
                                <div 
                                  key={pIdx} 
                                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-slate-100 bg-white hover:border-slate-300 transition duration-150 shadow-2xs"
                                >
                                  <div className="space-y-1.5 flex-1">
                                    <span className="block text-sm md:text-base font-bold text-slate-900 font-mono tracking-tight select-all leading-snug">
                                      {phrase.english}
                                    </span>
                                    <span className="block text-xs md:text-sm text-slate-600 font-medium">
                                      {phrase.japanese}
                                    </span>
                                  </div>

                                  <div className="flex items-center space-x-1 self-end sm:self-center shrink-0">
                                    {/* TTS Pronunciation Button */}
                                    <button
                                      type="button"
                                      onClick={() => isSpeakingThis ? stopSpeaking() : speak(phrase.english)}
                                      className={`p-1.5 rounded-md border transition cursor-pointer ${
                                        isSpeakingThis
                                          ? "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
                                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                      }`}
                                      title={isSpeakingThis ? "音声を停止" : "英語の発音を確認"}
                                    >
                                      {isSpeakingThis ? <VolumeX className="h-3.5 w-3.5 animate-bounce" /> : <Volume2 className="h-3.5 w-3.5" />}
                                    </button>

                                    {/* Copy Button */}
                                    <button
                                      type="button"
                                      onClick={() => copyToClipboard(phrase.english)}
                                      className="p-1.5 rounded-md border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                                      title="英語表現をコピー"
                                    >
                                      {copiedText === phrase.english ? (
                                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                                      ) : (
                                        <Copy className="h-3.5 w-3.5" />
                                      )}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Vocabulary & Overall Tips (Right Column: Span 4) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Vocab Header */}
              <div className="flex items-center space-x-2 pb-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                <h4 className="text-lg font-bold text-slate-900">重要プレゼン用キーワード</h4>
              </div>

              {/* Vocab Card List */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
                <p className="text-xs leading-relaxed text-slate-600">
                  このトピックに関してスピーチを行う際、聞き手に強いインパクトを残せる学術・ビジネスに適した重要表現です。
                </p>

                <div className="divide-y divide-slate-100">
                  {data.keyVocabulary.map((vocab, vIdx) => {
                    const isSpeakingExample = speakingText === vocab.example;
                    return (
                      <div key={vIdx} className="py-4 first:pt-0 last:pb-0 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-blue-700 font-mono">
                            {vocab.word}
                          </span>
                          <span className="text-xs md:text-sm text-slate-700 font-semibold bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                            {vocab.meaning}
                          </span>
                        </div>

                        {/* Usage Example */}
                        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2">
                          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            スピーチでの使用例
                          </span>
                          <p className="text-xs md:text-sm text-slate-800 font-mono leading-relaxed font-medium select-all">
                            "{vocab.example}"
                          </p>
                          
                          <div className="flex items-center justify-end space-x-1 pt-1">
                            <button
                              type="button"
                              onClick={() => isSpeakingExample ? stopSpeaking() : speak(vocab.example)}
                              className={`p-1 rounded border text-[10px] flex items-center space-x-1 cursor-pointer transition ${
                                isSpeakingExample 
                                  ? "bg-rose-50 border-rose-200 text-rose-600" 
                                  : "bg-white border-slate-200 text-slate-500 hover:text-slate-900"
                              }`}
                            >
                              {isSpeakingExample ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                              <span>{isSpeakingExample ? "停止" : "発音"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => copyToClipboard(vocab.example)}
                              className="p-1 rounded border border-slate-200 bg-white text-slate-500 hover:text-slate-900 text-[10px] flex items-center space-x-1 cursor-pointer transition"
                            >
                              {copiedText === vocab.example ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600" />
                                  <span className="text-emerald-600">コピー済</span>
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
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Presenting Tips Header */}
              <div className="flex items-center space-x-2 pt-2 pb-2">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="text-lg font-bold text-slate-900">このプレゼンの秘訣・コツ</h4>
              </div>

              {/* Overall Tips list */}
              <div className="bg-slate-900 text-slate-100 rounded-xl p-6 shadow-xs space-y-5">
                <p className="text-sm text-slate-300 font-medium border-b border-slate-800 pb-3">
                  日本人が本トピックの英語発表で聴衆を惹きつけるためのデリバリーのアドバイスです。
                </p>

                <ul className="space-y-4">
                  {data.overallTips.map((tip, tIdx) => (
                    <li key={tIdx} className="flex items-start space-x-3 text-sm text-slate-200 leading-relaxed">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30 text-xs mt-0.5">
                        {tIdx + 1}
                      </span>
                      <span className="flex-1">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
