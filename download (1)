import React from "react";
import { Presentation, Sparkles, BookOpen, CheckSquare } from "lucide-react";

interface HeaderProps {
  onSelectTopic: (topic: string, style: "standard" | "problem-solution" | "comparison") => void;
  onSelectDraft: (draft: string, focus: "general" | "formal" | "concise" | "persuasive") => void;
  onSelectSentence: (sentence: string) => void;
  activeTab: "planner" | "checker" | "proofreader";
  setActiveTab: (tab: "planner" | "checker" | "proofreader") => void;
}

export default function Header({ onSelectTopic, onSelectDraft, onSelectSentence, activeTab, setActiveTab }: HeaderProps) {
  const exampleTopics = [
    {
      topic: "The Impact of Artificial Intelligence on Future Jobs",
      style: "problem-solution" as const,
      label: "AIと未来の仕事 (問題解決型)",
    },
    {
      topic: "Benefits of Learning a Second Language in Childhood",
      style: "standard" as const,
      label: "子供の語学学習 (標準説得型)",
    },
    {
      topic: "Remote Work vs. Traditional Office Work",
      style: "comparison" as const,
      label: "在宅勤務 vs 出社 (比較対照型)",
    },
  ];

  const exampleDrafts = [
    {
      label: "サンプル原稿 1 (在宅勤務の利点 - 初級レベル)",
      focus: "formal" as const,
      draft: "Hello. Today I talk about remote work. I think remote work is very good. Because we do not need go to office. We can save time. And we can work anywhere. Also, company can save money. But sometimes we feel lonely. So remote work has good things and bad things. Thank you.",
    },
    {
      label: "サンプル原稿 2 (スマートウォッチ紹介 - カジュアル)",
      focus: "persuasive" as const,
      draft: "I want to show you about smart watch. Smart watch is popular. It can check our health. For example, heart rate and sleep. I wear it everyday. It is useful for busy person. But it is expensive. I think you should buy it if you have money. Thank you for listening.",
    },
  ];

  const exampleSentences = [
    {
      label: "例文 1 (接続詞の間違い)",
      sentence: "I want to go to America, because I can study English.",
    },
    {
      label: "例文 2 (主語・動詞の不一致)",
      sentence: "The number of young people are decreasing in Japan.",
    },
    {
      label: "例文 3 (不自然な表現)",
      sentence: "I am very difficult to solve this math question.",
    },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <Presentation className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">
                英語プレゼンテーション原稿作成支援アプリ
              </h1>
              <p className="text-xs md:text-sm text-slate-400 font-medium">
                AIがトピック構成プランニングから英文添削・ショート文チェックまで伴走
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 self-start md:self-auto flex-wrap gap-1">
            <button
              onClick={() => setActiveTab("planner")}
              className={`flex items-center space-x-2 px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "planner"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>構成プランナー</span>
            </button>
            <button
              onClick={() => setActiveTab("checker")}
              className={`flex items-center space-x-2 px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "checker"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <CheckSquare className="h-4 w-4" />
              <span>文章構成ツール</span>
            </button>
            <button
              onClick={() => setActiveTab("proofreader")}
              className={`flex items-center space-x-2 px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "proofreader"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>原稿添削・校正</span>
            </button>
          </div>
        </div>

        {/* Quick Fill Suggestions Bar */}
        <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="font-semibold text-slate-300">ワンタップでお試し:</span>
          {activeTab === "planner" && (
            <div className="flex flex-wrap gap-2">
              {exampleTopics.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectTopic(item.topic, item.style)}
                  className="bg-slate-850 hover:bg-slate-800 hover:text-blue-400 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition duration-150 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          {activeTab === "checker" && (
            <div className="flex flex-wrap gap-2">
              {exampleSentences.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectSentence(item.sentence)}
                  className="bg-slate-850 hover:bg-slate-800 hover:text-blue-400 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition duration-150 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
          {activeTab === "proofreader" && (
            <div className="flex flex-wrap gap-2">
              {exampleDrafts.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectDraft(item.draft, item.focus)}
                  className="bg-slate-850 hover:bg-slate-800 hover:text-blue-400 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800 transition duration-150 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

