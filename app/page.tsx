"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [formattedText, setFormattedText] = useState("");

  // 整形処理
  const formatText = () => {
    const formatted = text
      .replace(/\n{3,}/g, "\n\n") // 改行3つ以上を2つへ
      .trim();

    setFormattedText(formatted);
  };

  // コピー処理
  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      alert("コピーしました！");
    } catch (error) {
      alert("コピー失敗");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-2xl mx-auto bg-white p-5 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-5">
          Instagram改行ツール
        </h1>

        <p className="mb-3 text-gray-600">
          Instagram投稿用に改行を整形できます
        </p>

        {/* 入力欄 */}
        <textarea
          className="w-full border rounded-lg p-3 h-60"
          placeholder="ここに文章を入力..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* 文字数 */}
        <p className="mt-2 text-sm text-gray-500">
          文字数: {text.length}
        </p>

        {/* 整形ボタン */}
        <button
          onClick={formatText}
          className="mt-5 w-full bg-black text-white py-3 rounded-lg hover:opacity-80"
        >
          整形する
        </button>

        {/* 結果 */}
        {formattedText && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-3">
              整形結果
            </h2>

            <textarea
              className="w-full border rounded-lg p-3 h-60 bg-gray-50"
              value={formattedText}
              readOnly
            />

            <button
              onClick={copyText}
              className="mt-4 w-full border py-3 rounded-lg hover:bg-gray-100"
            >
              コピーする
            </button>
          </div>
        )}
      </div>
    </main>
  );
}