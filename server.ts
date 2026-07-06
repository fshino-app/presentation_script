import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON body parsing with reasonable size limits
app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI lazily
let aiClient: GoogleGenAI | null = null;
function getAi() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("Gemini APIキーが設定されていません。環境変数 GEMINI_API_KEY を設定してください。");
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Endpoint: Generate presentation structure and phrases from topic
app.post("/api/generate-structure", async (req, res) => {
  try {
    const { topic, style, level, stance } = req.body;

    if (!topic || typeof topic !== "string" || topic.trim() === "") {
      return res.status(400).json({ error: "トピックを入力してください。" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini APIキーが設定されていません。Vercel等のデプロイ環境であれば、環境変数（Environment Variables）に GEMINI_API_KEY を設定してください。",
      });
    }

    const ai = getAi();

    const targetLevel = level || 2;
    const levelPrompt = targetLevel === 1
      ? "Level 1 (初級・シンプル): 中学生・高校生・英語初級者が使いこなせる、シンプルで非常に分かりやすい表現、重要語彙、短めの1文で構成されたスピーチパターン（CEFR A2-B1レベル）。"
      : targetLevel === 3
      ? "Level 3 (上級・洗練): 学会、国際会議、または高度なグローバルビジネス交渉に適した、知的な表現、説得力ある論理的な語彙、より流暢でフォーマルなスピーチ表現（CEFR C1-C2レベル）。"
      : "Level 2 (中級・標準): 大学生や一般的なビジネスパーソンが自信を持って使える、標準的で明瞭・説得力のあるプレゼンテーション表現（CEFR B2レベル）。";

    const stancePrompt = stance && typeof stance === "string" && stance.trim() !== ""
      ? `【話し手の立場・視点】\n${stance}\n※話し手のこの立場に合致する、あるいはこの見解を効果的にサポートする論旨展開、便利なスピーチパターン、例文を設計してください。`
      : "【話し手の立場・視点】\n特に指定なし（ニュートラルで客観的な視点、または最も自然な主張の展開）";

    const templateStylePrompt = style === "problem-solution" 
      ? "Problem-Solution (問題解決型: 現状の課題を提示し、その原因、解決策、そして期待される効果を提案する構成)"
      : style === "comparison"
      ? "Comparison & Contrast (比較対照型: 二つの選択肢やアイデアの長所と短所を客観的に比較し、最後に推薦を述べる構成)"
      : "Standard Persuasive (標準的な説得型: ①自身の主張、②理由1・説明・具体例、③理由2・説明・具体例、④全体の結論という4部構成)";

    const prompt = `あなたは非常に優秀な英語プレゼン指導のプロフェッショナルコーチです。
ユーザーから提供されたプレゼンテーションのトピックについて、説得力があり分かりやすい英語プレゼンテーションの構成、章立て、具体的な目標、説明の組み立て方（理由・説明・具体例など）、そしてそのトピックに直結する英語表現・語彙の学習パッケージを生成してください。

【トピック】
${topic}

【指定された英語の表現レベル】
${levelPrompt}
※このレベル制限を遵守し、スピーチ構成内のusefulPhrasesやkeyVocabularyの例文（example）が指定の英語難易度になるように設計してください。

${stancePrompt}

【構成スタイル】
${templateStylePrompt}

【要件】
1. トピックに適した魅力的な英語プレゼンテーションのタイトル案（suggestedTitle）を作成してください。
2. プレゼンテーションの構成（structure）は4〜5ステップ（章）で作成してください。各ステップには、構成上の順序（stepNumber）、セクション名（sectionName）、このステップでの話し手としての目標（purpose）、具体的に展開すべき話の内容や思考のヒント（details）を含めてください。
3. 各ステップの状況で「そのまま使える便利な英語表現パターン（usefulPhrases）」を、日本語のニュアンス解説（japanese）付きで、各ステップに3つ以上含めてください。
4. このトピック特有の専門表現やトピックに関連して話すと効果的な重要キーワード（keyVocabulary）を5つ以上含め、それぞれの日本語訳（meaning）とプレゼンでの使用例（example）を記載してください。
5. 日本人がこのトピックで英語プレゼンを行う際のアドバイスやコツ（overallTips）を3つ以上挙げてください。

すべての出力テキスト（タイトル、解説、例文、単語）は、日本語の解説・英語の表現として自然かつ実用的なものにしてください。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert English presentation instructor. Always generate the requested JSON schema accurately. All instructional descriptions, explanations, meanings, and tips must be written in natural Japanese, while presentation phrases, vocabulary examples, and recommended titles must be in fluent, polished English matching the selected target English proficiency level.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            suggestedTitle: { type: Type.STRING, description: "Suggested attractive English title for the presentation" },
            structure: {
              type: Type.ARRAY,
              description: "Step-by-step structure of the presentation",
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER, description: "Order of the section starting from 1" },
                  sectionName: { type: Type.STRING, description: "Name of the section (e.g., Introduction, Reason 1, Conclusion)" },
                  purpose: { type: Type.STRING, description: "What the speaker must achieve in this section" },
                  details: { type: Type.STRING, description: "Guide on what details to speak about, such as providing reasons, evidence, or specific examples" },
                  usefulPhrases: {
                    type: Type.ARRAY,
                    description: "Polished English phrase patterns for this section with Japanese meanings",
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        english: { type: Type.STRING, description: "English phrase pattern with fill-in-the-blank placeholders like [...], e.g. 'In my opinion, [...] because...'" },
                        japanese: { type: Type.STRING, description: "Japanese meaning and context explanation for using this phrase" }
                      },
                      required: ["english", "japanese"]
                    }
                  }
                },
                required: ["stepNumber", "sectionName", "purpose", "details", "usefulPhrases"]
              }
            },
            keyVocabulary: {
              type: Type.ARRAY,
              description: "Crucial vocabulary and technical words specifically relevant to this topic",
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING, description: "English word or collocation" },
                  meaning: { type: Type.STRING, description: "Japanese translation and nuance" },
                  example: { type: Type.STRING, description: "Realistic example sentence using this word in a presentation context" }
                },
                required: ["word", "meaning", "example"]
              }
            },
            overallTips: {
              type: Type.ARRAY,
              description: "Actionable tips for presenting this specific topic in English (e.g., body language, vocal variety, cultural cues)",
              items: { type: Type.STRING }
            }
          },
          required: ["topic", "suggestedTitle", "structure", "keyVocabulary", "overallTips"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.error("Structure generation error:", error);
    res.status(500).json({ 
      error: "構成の自動生成中にエラーが発生しました。", 
      details: error.message || error 
    });
  }
});

// Endpoint: Concise Sentence and Structure Checker
app.post("/api/check-sentence", async (req, res) => {
  try {
    const { sentence } = req.body;

    if (!sentence || typeof sentence !== "string" || sentence.trim() === "") {
      return res.status(400).json({ error: "チェックする英語を入力してください。" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini APIキーが設定されていません。Vercel等のデプロイ環境であれば、環境変数（Environment Variables）に GEMINI_API_KEY を設定してください。",
      });
    }

    const ai = getAi();

    const prompt = `あなたは非常に親切な英語の文法・文章構成指導コーチです。
ユーザーから入力された英語の短い文章（一文、または二文程度）の文構造や文法、言葉遣いをチェックし、間違いや不自然な点があればそれを簡潔に日本語で解説し、最も自然で適切な英文（correctedSentence）を提供してください。
また、状況に応じた別の自然な言い回しのオプション（alternatives）を2個提案してください。

【ユーザーの入力文章】
${sentence}

【要件】
1. originalSentence には、入力されたそのままの文を入れてください。
2. correctedSentence には、文法や構造の誤りを正し、プレゼンなどで最も自然に響く洗練された修正後の文を入れてください。
3. explanation には、どこが間違っているか、なぜこの言葉や文構造の方が適切なのかを、学習者向けに「非常に簡潔かつ分かりやすく（箇条書きなどを使いつつ、50〜150文字程度で）」日本語で解説してください。
4. alternatives には、元のニュアンスを引き継ぎつつも、少し違った切り口やトーン（フォーマル、あるいはより簡潔な表現など）で表現できる別の自然な英文の選択肢（sentence）と、その簡潔なニュアンスや使用シーンの解説（nuance）を2個含めてください。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a concise and helpful English grammar and sentence structure editor. Your response must be in JSON matching the exact schema specified. All explanations and nuances must be written in highly concise, natural Japanese (under 150 characters), while corrected and alternative sentences must be in fluent, polished English.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            originalSentence: { type: Type.STRING },
            correctedSentence: { type: Type.STRING, description: "The single best grammatically correct and natural version of the sentence." },
            explanation: { type: Type.STRING, description: "A highly concise Japanese explanation of what was wrong and how to fix it." },
            alternatives: {
              type: Type.ARRAY,
              description: "Two alternative natural ways to express the same core idea",
              items: {
                type: Type.OBJECT,
                properties: {
                  sentence: { type: Type.STRING, description: "Alternative English sentence" },
                  nuance: { type: Type.STRING, description: "Concise Japanese description of the nuance or setting for this alternative" }
                },
                required: ["sentence", "nuance"]
              }
            }
          },
          required: ["originalSentence", "correctedSentence", "explanation", "alternatives"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.error("Sentence check error:", error);
    res.status(500).json({
      error: "文章のチェック中にエラーが発生しました。",
      details: error.message || error
    });
  }
});

// Endpoint: Proofread draft with explanations
app.post("/api/proofread-draft", async (req, res) => {
  try {
    const { draft, focus } = req.body;

    if (!draft || typeof draft !== "string" || draft.trim() === "") {
      return res.status(400).json({ error: "原稿を入力してください。" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini APIキーが設定されていません。Vercel等のデプロイ環境であれば、環境変数（Environment Variables）に GEMINI_API_KEY を設定してください。",
      });
    }

    const ai = getAi();

    const focusPrompt = focus === "formal"
      ? "Academic & Formal (学術的・フォーマルな発表に適した、客観的で洗練された表現、カジュアルすぎる表現の排除)"
      : focus === "concise"
      ? "Concise & Simple (簡潔・シンプル: 口頭発表で聞き手が理解しやすいよう、一文を短くし、冗長な言い回しをスッキリさせる)"
      : focus === "persuasive"
      ? "Persuasive & Powerful (説得力・インパクト: 能動態の積極的活用、聞き手に訴えかける感情豊かで明確な修辞表現、強いフレーズ)"
      : "General Polish (全体的なブラッシュアップ: 文法ミスの修正、自然なコロケーション、適切な接続詞の挿入、聞きやすさの向上)";

    const prompt = `あなたは大学や国際会議、ビジネスの現場で通用する英語プレゼンテーションの添削・校正を専門とするプロフェッショナル添削指導者です。
ユーザーが作成した英語プレゼンの原稿を添削し、元の文章と修正後の文章を並べて比較できるように構造化されたフィードバックを返してください。

【ユーザーの元原稿】
${draft}

【重視する添削スタイル】
${focusPrompt}

【要件】
1. 原稿全体の添削・ブラッシュアップを施した「完成された修正原稿（revisedText）」を作成してください。これはプレゼン全体の流れが一本の美しい英語のスピーチとして読み上げられる完全なテキストである必要があります。
2. 修正すべきポイントや、より良くするための変更点（improvements）を詳しく抽出してください。各項目には、元の文（original）、修正後の文（revised）、文法/語彙/ロジックの観点からの詳細な修正理由の解説（explanation）、およびカテゴリ（category: "grammar", "expression", "tone", "other" から選択）を必ず含めてください。
3. 原稿全体に対する評価、全体的な特徴、強み、改善の方向性をまとめた「総評（generalFeedback）」を丁寧な日本語で記載してください。
4. 単調な表現や、よりビジネス・学術プレゼンとしてふさわしい、より知的で豊かな表現への語彙のアップグレード提案（vocabularyUpgrades）を3つ以上提示してください。元々使われている表現（originalWord）、推奨されるアップグレード語彙（recommendedWord）、その理由（reason）を記述してください。

添削内容、特に「なぜそう変えるべきか」の理由説明は、学習者にとって腑に落ちるように、具体的かつ親身な日本語の文章で分かりやすく記述してください。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional English presentation editor and editor-in-chief. Your response must be in JSON matching the exact schema specified. All detailed feedback, explanations of reasons, general feedback, and tips must be in natural Japanese, while revised texts, original sentences, and upgraded vocabularies must be in fluent and clear English.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            revisedText: { type: Type.STRING, description: "The complete, fully polished, cohesive presentation speech script after corrections" },
            improvements: {
              type: Type.ARRAY,
              description: "Individual key point-by-point corrections and edits made in the draft",
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING, description: "The original sentence or fragment from the user's draft" },
                  revised: { type: Type.STRING, description: "The corrected or improved sentence or fragment" },
                  explanation: { type: Type.STRING, description: "Clear and educational explanation in Japanese of why this change is recommended (grammar, naturalness, professional presentation styling, etc.)" },
                  category: { type: Type.STRING, description: "Must be one of: 'grammar', 'expression', 'tone', 'other'" }
                },
                required: ["original", "revised", "explanation", "category"]
              }
            },
            generalFeedback: { type: Type.STRING, description: "A comprehensive feedback summary in Japanese detailing the draft's strengths, areas of improvement, and styling analysis" },
            vocabularyUpgrades: {
              type: Type.ARRAY,
              description: "Specific suggestions to swap basic words for more formal, dynamic, or professional presentation alternatives",
              items: {
                type: Type.OBJECT,
                properties: {
                  originalWord: { type: Type.STRING, description: "Simple or basic word used by the user, e.g. 'bad', 'show'" },
                  recommendedWord: { type: Type.STRING, description: "Stronger or more formal alternative, e.g. 'suboptimal', 'demonstrate'" },
                  reason: { type: Type.STRING, description: "Japanese explanation of how this word improves the presentation's impact" }
                },
                required: ["originalWord", "recommendedWord", "reason"]
              }
            }
          },
          required: ["revisedText", "improvements", "generalFeedback", "vocabularyUpgrades"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }

    const data = JSON.parse(text);
    res.json(data);
  } catch (error: any) {
    console.error("Proofread draft error:", error);
    res.status(500).json({
      error: "原稿の添削・校正中にエラーが発生しました。",
      details: error.message || error
    });
  }
});

// Setup Vite Dev Server / Static Hosting based on Environment
async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  start().catch((err) => {
    console.error("Failed to start server:", err);
  });
}

export default app;
