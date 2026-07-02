import React, { useState } from "react";
import Header from "./components/Header";
import StructurePlanner from "./components/StructurePlanner";
import DraftProofreader from "./components/DraftProofreader";
import SentenceChecker from "./components/SentenceChecker";
import { 
  PresentationStructureResponse, 
  PresentationStyle, 
  ProofreadResponse, 
  ProofreadFocus,
  EnglishLevel,
  SentenceCheckResponse
} from "./types";
import { 
  AlertCircle, 
  ExternalLink, 
  CheckCircle, 
  Clock, 
  BookOpen, 
  BrainCircuit,
  Settings,
  HelpCircle,
  Sparkles
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"planner" | "checker" | "proofreader">("planner");
  
  // States for Planner
  const [topicInput, setTopicInput] = useState("");
  const [styleInput, setStyleInput] = useState<PresentationStyle>("standard");
  const [englishLevelInput, setEnglishLevelInput] = useState<EnglishLevel>(2);
  const [stanceInput, setStanceInput] = useState("");
  const [plannerData, setPlannerData] = useState<PresentationStructureResponse | null>(null);
  const [plannerLoading, setPlannerLoading] = useState(false);
  const [plannerError, setPlannerError] = useState<string | null>(null);

  // States for Sentence Checker
  const [sentenceInput, setSentenceInput] = useState("");
  const [checkerData, setCheckerData] = useState<SentenceCheckResponse | null>(null);
  const [checkerLoading, setCheckerLoading] = useState(false);
  const [checkerError, setCheckerError] = useState<string | null>(null);

  // States for Proofreader
  const [draftInput, setDraftInput] = useState("");
  const [focusInput, setFocusInput] = useState<ProofreadFocus>("general");
  const [proofreadData, setProofreadData] = useState<ProofreadResponse | null>(null);
  const [proofreadLoading, setProofreadLoading] = useState(false);
  const [proofreadError, setProofreadError] = useState<string | null>(null);

  // Quick select actions from Header
  const handleSelectTopic = (topic: string, style: PresentationStyle) => {
    setTopicInput(topic);
    setStyleInput(style);
    setActiveTab("planner");
    // Auto trigger generation
    generateStructure(topic, style, englishLevelInput, stanceInput);
  };

  const handleSelectDraft = (draft: string, focus: ProofreadFocus) => {
    setDraftInput(draft);
    setFocusInput(focus);
    setActiveTab("proofreader");
    // Auto trigger proofreading
    proofreadDraft(draft, focus);
  };

  const handleSelectSentence = (sentence: string) => {
    setSentenceInput(sentence);
    setActiveTab("checker");
    // Auto trigger sentence checking
    checkSentence(sentence);
  };

  // API Call: Structure Generator
  const generateStructure = async (topic: string, style: PresentationStyle, level: EnglishLevel, stance: string) => {
    setPlannerLoading(true);
    setPlannerError(null);
    try {
      const response = await fetch("/api/generate-structure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, style, level, stance }),
      });
      
      const text = await response.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `HTTP ${response.status}: サーバーでエラーが発生しました。`);
      }

      if (!response.ok) {
        throw new Error(data.error || "構成の自動生成中に問題が発生しました。");
      }
      setPlannerData(data);
    } catch (err: any) {
      console.error(err);
      setPlannerError(err.message || "予期せぬエラーが発生しました。");
    } finally {
      setPlannerLoading(false);
    }
  };

  // API Call: Sentence Checker
  const checkSentence = async (sentence: string) => {
    setCheckerLoading(true);
    setCheckerError(null);
    try {
      const response = await fetch("/api/check-sentence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentence }),
      });

      const text = await response.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `HTTP ${response.status}: サーバーでエラーが発生しました。`);
      }

      if (!response.ok) {
        throw new Error(data.error || "文章チェック中に問題が発生しました。");
      }
      setCheckerData(data);
    } catch (err: any) {
      console.error(err);
      setCheckerError(err.message || "予期せぬエラーが発生しました。");
    } finally {
      setCheckerLoading(false);
    }
  };

  // API Call: Proofreader
  const proofreadDraft = async (draft: string, focus: ProofreadFocus) => {
    setProofreadLoading(true);
    setProofreadError(null);
    try {
      const response = await fetch("/api/proofread-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, focus }),
      });

      const text = await response.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `HTTP ${response.status}: サーバーでエラーが発生しました。`);
      }

      if (!response.ok) {
        throw new Error(data.error || "原稿添削中に問題が発生しました。");
      }
      setProofreadData(data);
    } catch (err: any) {
      console.error(err);
      setProofreadError(err.message || "予期せぬエラーが発生しました。");
    } finally {
      setProofreadLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header component containing tabs & quick selections */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectTopic={handleSelectTopic}
        onSelectDraft={handleSelectDraft}
        onSelectSentence={handleSelectSentence}
      />

      {/* Main workspace layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 gap-8">
        {/* Left Hand Quick Panel / Sidebar (Geometric Balance styling) */}
        <aside className="w-full md:w-80 bg-white border border-slate-200 p-6 flex flex-col shrink-0 rounded-2xl shadow-sm">
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              発表準備 3ステップガイド
            </h3>
            
            <div className="space-y-5">
              {/* Step 1 */}
              <div className="group relative">
                <div className="flex gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-600 font-bold text-xs shrink-0 mt-0.5 border border-blue-100">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                      構成を自動生成する
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      <strong className="text-blue-600">「構成プランナー」</strong>に話したいテーマを入力。英語レベルや立場に合わせた「論理構成」と「すぐ使える便利表現」を瞬時に作成します。
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="group relative">
                <div className="flex gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs shrink-0 mt-0.5 border border-indigo-100">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                      不安な一文をチェック
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      <strong className="text-indigo-600">「文章構成ツール」</strong>で、文法や不自然な表現をピンポイント確認。AIコーチが優しく修正ポイントを解説します。
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="group relative">
                <div className="flex gap-3">
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 font-bold text-xs shrink-0 mt-0.5 border border-emerald-100">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                      原稿全体をまとめて添削
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      <strong className="text-emerald-600">「原稿添削・校正」</strong>で、全体の原稿を美しく磨き上げます。目的別に4つのフォーカスから添削スタイルを選択可能です。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Practical tips block */}
            <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <h5 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 text-blue-600" />
                おすすめの作成手順
              </h5>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                まずは<span className="font-semibold text-slate-700">構成プランナー</span>で全体骨子と表現を掴み、自分で書いた気になる文を<span className="font-semibold text-slate-700">文章構成ツール</span>で個別に修正。最後に<span className="font-semibold text-slate-700">原稿添削・校正</span>で通し原稿を一気に添削するのが一番スマートでおすすめです！
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content Workspace Panel */}
        <main className="flex-1 min-w-0 bg-slate-100 rounded-sm p-4 sm:p-6 md:p-8 border border-slate-200">
          {/* Display general errors if any */}
          {activeTab === "planner" && plannerError && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-sm text-sm text-red-800 flex items-start space-x-3 shadow-sm">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold">エラーが発生しました</h4>
                <p className="mt-1 text-xs text-red-700 leading-normal">{plannerError}</p>
                <button
                  onClick={() => generateStructure(topicInput, styleInput, englishLevelInput, stanceInput)}
                  className="mt-3 text-xs bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-sm font-semibold transition cursor-pointer text-red-900"
                >
                  再試行する
                </button>
              </div>
            </div>
          )}

          {activeTab === "checker" && checkerError && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-sm text-sm text-red-800 flex items-start space-x-3 shadow-sm">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold">エラーが発生しました</h4>
                <p className="mt-1 text-xs text-red-700 leading-normal">{checkerError}</p>
                <button
                  onClick={() => checkSentence(sentenceInput)}
                  className="mt-3 text-xs bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-sm font-semibold transition cursor-pointer text-red-900"
                >
                  再試行する
                </button>
              </div>
            </div>
          )}

          {activeTab === "proofreader" && proofreadError && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-sm text-sm text-red-800 flex items-start space-x-3 shadow-sm">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold">エラーが発生しました</h4>
                <p className="mt-1 text-xs text-red-700 leading-normal">{proofreadError}</p>
                <button
                  onClick={() => proofreadDraft(draftInput, focusInput)}
                  className="mt-3 text-xs bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-sm font-semibold transition cursor-pointer text-red-900"
                >
                  再試行する
                </button>
              </div>
            </div>
          )}

          {/* Conditional Component Mounting based on Active Tab */}
          {activeTab === "planner" ? (
            <StructurePlanner
              data={plannerData}
              loading={plannerLoading}
              onGenerate={(topic, style, level, stance) => generateStructure(topic, style, level, stance)}
              topicInput={topicInput}
              setTopicInput={setTopicInput}
              styleInput={styleInput}
              setStyleInput={setStyleInput}
              englishLevelInput={englishLevelInput}
              setEnglishLevelInput={setEnglishLevelInput}
              stanceInput={stanceInput}
              setStanceInput={setStanceInput}
            />
          ) : activeTab === "checker" ? (
            <SentenceChecker
              data={checkerData}
              loading={checkerLoading}
              onCheck={(sentence) => checkSentence(sentence)}
              sentenceInput={sentenceInput}
              setSentenceInput={setSentenceInput}
            />
          ) : (
            <DraftProofreader
              data={proofreadData}
              loading={proofreadLoading}
              onProofread={(draft, focus) => proofreadDraft(draft, focus)}
              draftInput={draftInput}
              setDraftInput={setDraftInput}
              focusInput={focusInput}
              setFocusInput={setFocusInput}
            />
          )}
        </main>
      </div>

      {/* Footer matching Geometric Balance theme */}
      <footer className="bg-white border-t border-slate-200 text-slate-400 text-[10px] uppercase font-mono py-4 px-6 md:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-6 items-center flex-wrap justify-center">
            <span>
              READABILITY ASSISTANCE: <span className="text-slate-800 font-bold">CEFR B1-C2 COMPLIANT</span>
            </span>
            <span className="hidden sm:inline">|</span>
            <span>
              MODEL: <span className="text-slate-800 font-bold">GEMINI 3.5 FLASH</span>
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>TIME CHECK: 2026-07-01</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] text-slate-500 font-bold tracking-wider">
              AI ASSISTANCE ACTIVE
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
