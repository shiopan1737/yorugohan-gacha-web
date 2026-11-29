// 候補のリスト（ここを書き換えれば好きなテーマにできます）
const menus = [
  { title: "カレーライス", detail: "迷ったらこれ！安定の美味しさ。" },
  { title: "ハンバーグ", detail: "ちょっと贅沢に洋食気分で。" },
  { title: "ラーメン", detail: "こってり系？あっさり系？" },
 { title: "お寿司・海鮮丼", detail: "自分へのご褒美にさっぱりと!" },
  { title: "唐揚げ定食", detail: "ガッツリ食べて元気を出そう。" },
  { title: "パスタ", detail: "ペペロンチーノやカルボナーラなど気分で選択！" }
];

// HTMLの要素を取得
const button = document.getElementById("gacha-btn");
const resultTitle = document.getElementById("result-title");
const resultDetail = document.getElementById("result-detail");

// ボタンを押したときの処理
button.addEventListener("click", function() {
  // 0〜リストの数までのランダムな数字を作る
  const randomIndex = Math.floor(Math.random() * menus.length);
  
  // 選ばれたデータを画面に表示する
  resultTitle.textContent = menus[randomIndex].title;
  resultDetail.textContent = menus[randomIndex].detail;
});
