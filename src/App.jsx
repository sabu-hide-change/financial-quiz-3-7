// npm install lucide-react recharts

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Check, 
  X, 
  Home, 
  RotateCcw, 
  BookOpen, 
  Trophy, 
  AlertCircle, 
  ChevronRight, 
  Lightbulb, 
  Settings,
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

// ============================================================================
// データ定義 (問題集の内容)
// ============================================================================

const QUIZ_DATA = [
  {
    id: 1,
    category: "商圏の理論",
    question: "商圏の理論に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "ライリーの法則を用いて、2つの都市がその間にある都市から顧客を集客する割合を求めることができる。" },
      { id: 'イ', text: "ライリー＆コンバースの法則を用いて、2つの都市の商圏分岐点を求めることができる。" },
      { id: 'ウ', text: "ライリーの法則は、最寄品の商圏分析よりも、買回品の商圏分析をするのに適している。" },
      { id: 'エ', text: "ライリー＆コンバースの法則を用いて、ある地域の消費者が、ある商業集積地へ買い物にでかける確率を求めることができる。" },
    ],
    correctAnswer: 'エ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>エ</strong> です。</p>
        <p><strong>エ</strong> は不適切です。ライリー＆コンバースの法則は商圏分岐点を求めるものであり、「ある商業集積地へ買い物に出かける確率」を求めるのは「ハフ・モデル」です。</p>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-2">【ここが重要】商圏の理論</h4>
          <table className="w-full text-sm text-left border-collapse bg-white">
            <tbody>
              <tr className="border-b">
                <th className="p-2 bg-blue-100 font-semibold w-1/3">ライリーの法則</th>
                <td className="p-2">2つの都市が中間都市から顧客を吸引する割合は、人口に比例し、距離の2乗に反比例する。買回品向き。</td>
              </tr>
              <tr>
                <th className="p-2 bg-blue-100 font-semibold">ライリー＆コンバースの法則</th>
                <td className="p-2">ライリーの法則に基づき、2都市間の「商圏分岐点」を計算する法則。</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    )
  },
  {
    id: 2,
    category: "商圏の理論 (計算)",
    question: "ライリーの法則を用いてＡ市とＢ市がＺ町から吸引する購買力の比率を求める場合、最も適切なものを下記の解答群から選べ。",
    diagram: (
      <div className="flex items-center justify-between p-6 bg-gray-100 rounded-lg my-4 text-sm font-bold">
        <div className="bg-white p-4 border-2 border-gray-400 rounded text-center w-24">
          <div>A市</div>
          <div className="text-xs font-normal">人口30万人</div>
        </div>
        <div className="flex-1 flex flex-col items-center mx-2">
          <div className="text-xs text-gray-500">4km</div>
          <div className="h-0.5 w-full bg-gray-400 relative"></div>
        </div>
        <div className="bg-white p-3 border-2 border-gray-400 rounded-full text-center w-20 h-20 flex items-center justify-center">
          Z町
        </div>
        <div className="flex-1 flex flex-col items-center mx-2">
          <div className="text-xs text-gray-500">8km</div>
          <div className="h-0.5 w-full bg-gray-400 relative"></div>
        </div>
        <div className="bg-white p-4 border-2 border-gray-400 rounded text-center w-24">
          <div>B市</div>
          <div className="text-xs font-normal">人口60万人</div>
        </div>
      </div>
    ),
    options: [
      { id: 'ア', text: "Ａ市：Ｂ市 ＝ １：２" },
      { id: 'イ', text: "Ａ市：Ｂ市 ＝ １：３" },
      { id: 'ウ', text: "Ａ市：Ｂ市 ＝ ２：１" },
      { id: 'エ', text: "Ａ市：Ｂ市 ＝ ３：１" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <div className="bg-gray-50 p-4 rounded border">
          <p className="mb-2 font-bold">計算式：</p>
          <p className="font-mono text-sm bg-white p-2 border rounded">
            (Aの吸引力 / Bの吸引力) <br/>
            = (A人口 / B人口) × (B距離 / A距離)² <br/>
            = (30万 / 60万) × (8km / 4km)² <br/>
            = 0.5 × (2)² <br/>
            = 0.5 × 4 <br/>
            = 2
          </p>
          <p className="mt-2">したがって、A市：B市 ＝ 2：1 となります。</p>
        </div>
      </div>
    )
  },
  {
    id: 3,
    category: "商店街・共同店舗",
    question: "商店街や共同店舗に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "繁栄している商店街は、衰退している商店街よりも、積極的に祭りやイベントを実施している。" },
      { id: 'イ', text: "街灯の整備は、商店街の持つ「安全性や快適性」の機能を強化することになる。" },
      { id: 'ウ', text: "共同店舗は、複数の店舗が集まって商業集積の機能を実現するものだが、大型ショッピングセンターのようなワンストップショッピング機能を提供することはできない。" },
      { id: 'エ', text: "共同店舗の経営は、複数の事業者による協同組合や合弁会社という形をとる場合が多く、運営が難しいという問題がある。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <p><strong>ウ</strong> は不適切です。共同店舗はテナントビルなどを作り商業集積機能を実現するもので、大型ショッピングセンターのようなワンストップショッピング機能を提供することが<strong>できます</strong>。</p>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-bold text-green-800 mb-2">【ここが重要】商店街の機能</h4>
          <ul className="list-disc pl-5 text-sm space-y-1">
            <li><strong>利便性:</strong> ワンストップショッピングなど。</li>
            <li><strong>安全性・快適性:</strong> アーケード、街灯、カラー舗装、バリアフリーなど。</li>
            <li><strong>情報性:</strong> 案内板、ミニコミ誌など。</li>
            <li><strong>娯楽性・文化性:</strong> 祭り、イベント、コミュニティ機能。</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 4,
    category: "ショッピングセンター",
    question: "ショッピングセンターに関する説明として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "ショッピングセンターは、デベロッパーなどによって計画的に作られた商業施設である。" },
      { id: 'イ', text: "一般的なショッピングセンターは、核店舗またはキーテナントと呼ばれる百貨店やスーパーなどの大型店舗を中心に、専門店や娯楽施設から構成されることが多い。" },
      { id: 'ウ', text: "アウトレットモールとは、広大な売場面積と、豊富な品揃え、低価格で、まとめ買いをする顧客をターゲットとした、大型の小売店舗である。" },
      { id: 'エ', text: "パワーセンターとは、カテゴリーキラーと呼ばれる大型専門店を複数集めたショッピングセンターである。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <p><strong>ウ</strong> は不適切です。記述の内容は「ハイパーマーケット」等に近いです。アウトレットモールは、メーカーや小売の過剰在庫、旧モデル、キズものなどを安価で販売する商業集積のことです。</p>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-sm">
          <p><strong>パワーセンター:</strong> カテゴリーキラー（玩具、家電など特定分野の大型専門店）を複数集めたSC。</p>
          <p><strong>デベロッパー:</strong> 開発の専門業者。立地選定、配置、設計などを計画的に行う。</p>
        </div>
      </div>
    )
  },
  {
    id: 5,
    category: "店舗機能",
    question: "店舗機能に関する記述の組合せとして、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "情報発信機能　－　新聞に売り出しのチラシを入れたり、メールマガジンでイベントを告知する。" },
      { id: 'イ', text: "選択機能　－　美容室をガラス張りにして店内のカットの様子が見られるようにしたり、店頭に割引券を置く。" },
      { id: 'ウ', text: "演出機能　－　野菜売り場で、野菜がより新鮮に見えるように照明の種類や角度を調整する。" },
      { id: 'エ', text: "購入促進機能　－　食肉コーナーで新商品のウィンナーを焼いて来店客に試食を勧める。" },
    ],
    correctAnswer: 'イ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>イ</strong> です。</p>
        <p><strong>イ</strong> は不適切です。店内の様子を見せたり割引券を置くのは、顧客を店内に「誘導」するための<strong>誘導機能</strong>に関する記述です。選択機能は「選びやすい陳列」などを指します。</p>
        <table className="w-full text-xs text-left border-collapse bg-white mt-2">
          <thead>
            <tr className="bg-gray-100 border-b"><th className="p-2">機能</th><th className="p-2">概要</th></tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="p-2 font-bold">訴求機能</td><td className="p-2">存在を知ってもらう（看板など）</td></tr>
            <tr className="border-b"><td className="p-2 font-bold">誘導機能</td><td className="p-2">店内へ入らせる（店頭演出など）</td></tr>
            <tr className="border-b"><td className="p-2 font-bold">演出機能</td><td className="p-2">購買意欲を高める（照明、BGM）</td></tr>
            <tr className="border-b"><td className="p-2 font-bold">選択機能</td><td className="p-2">選びやすくする（陳列）</td></tr>
            <tr><td className="p-2 font-bold">購入促進</td><td className="p-2">決断させる（POP、接客、試食）</td></tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 6,
    category: "販売形態",
    question: "販売形態に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "対面販売のメリットとして、商品の管理がしやすく、破損や汚れなどのロスが少ないことが挙げられる。" },
      { id: 'イ', text: "買回品の販売では、側面販売が採用されることが多い。" },
      { id: 'ウ', text: "セルフサービス型の販売形態は、多くのスーパーマーケットやコンビニエンスストアで採用されている。" },
      { id: 'エ', text: "側面販売は、店員が顧客の要望や疑問などに細かく応えながら、その顧客にあった商品を勧める販売形態で、代表的なものに化粧品がある。" },
    ],
    correctAnswer: 'エ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>エ</strong> です。</p>
        <p><strong>エ</strong> は不適切です。記述のような顧客に密着した対応（化粧品など）は<strong>対面販売</strong>の特徴です。側面販売は、販売員が顧客と同じ側に立ち、必要に応じて説明する形態（家電や衣料品などの買回品）です。</p>
      </div>
    )
  },
  {
    id: 7,
    category: "店舗の外装",
    question: "店舗の外装に関する記述として、最も適切なものはどれか。",
    options: [
      { id: 'ア', text: "袖看板とは、看板の一種で店頭の前の歩道に置かれるものである。" },
      { id: 'イ', text: "ファサードは、店舗正面の内、パラペットより下の部分を指す。" },
      { id: 'ウ', text: "パラペットとは、店頭の上部にあたる部分で、店舗イメージを伝えるための看板などに利用される。" },
      { id: 'エ', text: "スタンド看板とは、看板の一種で屋上に立てられるものである。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <p>パラペットはファサードの上部（入口上部）で、店名看板などが設置される場所です。</p>
        <div className="border-2 border-gray-300 p-4 rounded bg-gray-50 flex flex-col items-center">
          <div className="text-sm font-bold mb-2">ファサード (店舗正面全体)</div>
          <div className="w-48 h-12 bg-blue-600 text-white flex items-center justify-center border-2 border-black mb-1">
            パラペット (看板)
          </div>
          <div className="w-64 h-32 bg-yellow-100 border-2 border-black relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-500">
              店頭 (入口など)
            </div>
          </div>
        </div>
        <ul className="text-sm list-disc pl-5 mt-2">
          <li><strong>袖看板:</strong> 道路に突き出す看板。</li>
          <li><strong>スタンド看板:</strong> 歩道に置く看板。</li>
          <li><strong>ファサード:</strong> 店舗の「顔」となる正面全体。</li>
        </ul>
      </div>
    )
  },
  {
    id: 8,
    category: "店舗の出入口",
    question: "店舗の出入り口に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "コンビニエンスストアは、一般的に透視度が高くなるように設計されている。" },
      { id: 'イ', text: "防音効果を高めるには、開放感が低くなるように設計した方がよい。" },
      { id: 'ウ', text: "宝石小売店の高級感を高めるためには、店舗の開放度を低く設計した方がよい。" },
      { id: 'エ', text: "透視度が高い美容室は、顧客が親しみを持ちやすくなる効果を期待できる。" },
    ],
    correctAnswer: 'イ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>イ</strong> です。</p>
        <p><strong>イ</strong> は不適切です。「開放感」は「透視度（中が見える度合い）」のことです。防音に必要なのは入り口の幅を狭くするなどの「開放度（物理的な開け放ち）」を低くすることであり、ガラス張りなどの透視度（開放感）は防音に関係ありません。</p>
        <div className="bg-red-50 p-3 rounded text-sm">
          <p><strong>開放度:</strong> 入り口の広さ。広いと入りやすい（最寄品）、狭いと高級感/防音（買回品/宝飾）。</p>
          <p><strong>透視度（開放感）:</strong> 中が見えるかどうか。見えると親しみやすい。</p>
        </div>
      </div>
    )
  },
  {
    id: 9,
    category: "売場レイアウト",
    question: "売場レイアウトに関する記述として、最も適切なものはどれか。",
    options: [
      { id: 'ア', text: "客動線も従業員動線も出来るだけ長くなるように、売り場レイアウトを設計するのが望ましい。" },
      { id: 'イ', text: "ワンウェイコントロールとは、客動線が長くなるように制御することである。" },
      { id: 'ウ', text: "副通路とは、多くの顧客が通る通路のことをいい、店舗の隅々まで行きわたるように設計するのが望ましい。" },
      { id: 'エ', text: "マグネットとは、売れ筋の商品や、話題の商品、特売品などを配置した、顧客を引き付ける売り場のことである。" },
    ],
    correctAnswer: 'エ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>エ</strong> です。</p>
        <ul className="text-sm list-disc pl-5 space-y-1">
          <li><strong>ア:</strong> 客動線は長く、従業員動線は短くするのが基本。</li>
          <li><strong>イ:</strong> ワンウェイコントロールは、入口から出口まで「一方向に」流れるように制御すること。</li>
          <li><strong>ウ:</strong> 記述は「主通路」の内容。副通路は主通路から枝分かれする通路。</li>
          <li><strong>エ:</strong> 正しい。マグネット売場を工夫して配置し、客動線を長くする。</li>
        </ul>
      </div>
    )
  },
  {
    id: 10,
    category: "ゾーニング",
    question: "効果的な売場を作るための商品のゾーニングに関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "非計画購買性の高い商品は店の奥の方に配置し、計画購買性が高い商品については店頭近辺に配置する。" },
      { id: 'イ', text: "陳列棚全体の視認性を高めるために、ストーリー性やカラー・コンディショニングなどに配慮して商品を配置する。" },
      { id: 'ウ', text: "客動線を長くするために、マグネットを主通路の突当たりや、棚のエンドに配置する。" },
      { id: 'エ', text: "関連購買を促進するために、関連購入の割合が高い商品を近接して配置する。" },
    ],
    correctAnswer: 'ア',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ア</strong> です。</p>
        <p><strong>ア</strong> は逆です。<strong>計画購買品（目的買い）</strong>は奥に配置して客を奥まで誘導し、<strong>非計画購買品（ついで買い）</strong>は店頭や動線上の目立つ場所に配置します。</p>
      </div>
    )
  },
  {
    id: 11,
    category: "売場の什器",
    question: "売場の什器に関する記述として、最も適切なものはどれか。",
    options: [
      { id: 'ア', text: "ステージとは、スーパーなどでよく見かけられる什器で、様々な商品が並べられるように複数の棚がついている。" },
      { id: 'イ', text: "リーチインケースとは、スーパーなどでよく見かけられる什器で、アイスクリームなどがすぐに取り出せるように、ガラス扉がないタイプが多い。" },
      { id: 'ウ', text: "ウォークインケースとは、コンビニエンスストアなどでよく見かけられる什器で、飲料などを後ろから補充できる。" },
      { id: 'エ', text: "ショーケースとは、ブランド品の小売店などでよく見かけられる什器で、通行人を引きつけるように、通りに面した部分に商品を飾り付けることができる。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <ul className="text-sm list-disc pl-5 space-y-1">
          <li><strong>ア:</strong> ステージは床より一段高い展示台。記述は「ゴンドラ（陳列台）」の内容。</li>
          <li><strong>イ:</strong> リーチインケースはガラス扉が「ある」タイプ。</li>
          <li><strong>ウ:</strong> 正しい。コンビニの飲料コーナーなど。</li>
          <li><strong>エ:</strong> 記述は「ショーウィンドウ」の内容。ショーケースは店内のガラスケース。</li>
        </ul>
      </div>
    )
  },
  {
    id: 12,
    category: "照明の種類と方法",
    question: "照明の種類や方法に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "ベース照明とは、蛍光灯に代表されるもので、店舗全体を平均的に明るくするために付けられる照明である。" },
      { id: 'イ', text: "半直接照明とは、壁や天井などに反射させた光の一部をカバーを通して下に漏らして、対象物を照らす方法である。" },
      { id: 'ウ', text: "装飾照明とは、シャンデリアに代表されるように、明るさよりも装飾性を重視した照明である。" },
      { id: 'エ', text: "間接照明とは、演出効果を高めるために、壁や天井などに反射させた光で、対象物を照らす方法である。" },
    ],
    correctAnswer: 'イ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>イ</strong> です。</p>
        <p><strong>イ</strong> は「半間接照明」の説明です。半直接照明は、主に対象を直接照らしつつ、一部の光を上に漏らして天井も少し明るくする方法です。</p>
        <div className="grid grid-cols-2 gap-2 text-xs text-center">
          <div className="border p-2 rounded">
            <div className="font-bold">直接照明</div>
            <div className="text-yellow-500">↓ (100%)</div>
          </div>
          <div className="border p-2 rounded">
            <div className="font-bold">間接照明</div>
            <div className="text-yellow-500">↑ (反射)</div>
          </div>
          <div className="border p-2 rounded bg-red-50">
            <div className="font-bold text-red-600">半直接照明</div>
            <div className="text-yellow-500">↓↓ (主) <br/> ↑ (従)</div>
          </div>
          <div className="border p-2 rounded bg-red-50">
            <div className="font-bold text-red-600">半間接照明</div>
            <div className="text-yellow-500">↑↑ (主) <br/> ↓ (従)</div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 13,
    category: "照明と色彩",
    question: "照明と色彩に関する記述として、最も適切なものはどれか。",
    options: [
      { id: 'ア', text: "色温度とは、光源がもつ光の色を定量的に表したもので、単位にはアールエイ(Ra)が用いられる。" },
      { id: 'イ', text: "光束とは、光の明るさの度合いを定量的に表したもので、単位にはルクス(lx)が用いられる。" },
      { id: 'ウ', text: "照度とは、光により照らされる面の明るさを定量的に表したもので、単位にはルーメン(lm)が用いられる。" },
      { id: 'エ', text: "色温度の値は、青白い光に比べて、赤い光の方が低くなる。" },
    ],
    correctAnswer: 'エ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>エ</strong> です。</p>
        <p>色温度（ケルビン/K）は、低いと赤く（暖色）、高いと青白く（寒色）なります。</p>
        <table className="w-full text-xs text-left border-collapse bg-white mt-2">
          <tbody>
            <tr className="border-b"><th className="p-2 bg-gray-100">光束 (lm)</th><td className="p-2">光源から出る光の量（記述イはルクスとなっているため誤り）。</td></tr>
            <tr className="border-b"><th className="p-2 bg-gray-100">照度 (lx)</th><td className="p-2">照らされる面の明るさ（記述ウはルーメンとなっているため誤り）。</td></tr>
            <tr className="border-b"><th className="p-2 bg-gray-100">色温度 (K)</th><td className="p-2">光の色味。Raは演色性（色の再現性）。</td></tr>
          </tbody>
        </table>
      </div>
    )
  },
  {
    id: 14,
    category: "照明と平均評価数",
    question: "照明の基礎用語の解説として、空欄①～④にあてはまる語句として最も適切なものの組み合わせを選べ。\n\n① 光源から出てくる光の量を示す単位\n② 光源からある方向に向かう光の強さを示す単位\n③ 色温度を示す単位\n④ ある物体を照らしたとき、その物体の色の見え方に及ぼす光源の性質",
    options: [
      { id: 'ア', text: "①：ルクス（Lx）　②：カンデラ（cd）　③：ルーメン（lm）　④：平均光色評価数" },
      { id: 'イ', text: "①：カンデラ（cd）　②：ルーメン（lm）　③：ルクス（Lx）　④：平均光源評価数" },
      { id: 'ウ', text: "①：ルーメン（lm）　②：カンデラ（cd）　③：ケルビン（k）　④：平均演色評価数" },
      { id: 'エ', text: "①：ルーメン（lm）　②：ケルビン（k）　③：カンデラ（cd）　④：平均演色評価数" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <ul className="text-sm list-disc pl-5">
          <li><strong>① 光束:</strong> ルーメン (lm)</li>
          <li><strong>② 光度:</strong> カンデラ (cd)</li>
          <li><strong>③ 色温度:</strong> ケルビン (K)</li>
          <li><strong>④ 演色性:</strong> 平均演色評価数 (Ra)</li>
        </ul>
      </div>
    )
  },
  {
    id: 15,
    category: "まちづくり3法 1",
    question: "「まちづくり3法」に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "まちづくり3法とは、「都市計画法」、「大規模小売店舗立地法」「中心市街地活性化法」の3つを指す。" },
      { id: 'イ', text: "都市計画法では、床面積が1万平方メートルを超える大規模集客施設の建設を「商業地域」「近隣商業地域」「準工業地域」の3地域に限定している。" },
      { id: 'ウ', text: "都市計画法において、都市計画区域外で乱開発が懸念される、準都市計画区域の指定は、原則として市町村が行う。" },
      { id: 'エ', text: "都市計画法における、市街化区域と市街化調整区域を区分することを、線引きと呼ぶ。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <p><strong>ウ</strong> は不適切です。準都市計画区域の指定は、原則として<strong>都道府県</strong>が行います。</p>
        <div className="bg-blue-50 p-2 rounded text-sm">
          <strong>2006年改正ポイント:</strong> 1万㎡超の大規模施設の建設は「商業」「近隣商業」「準工業」の3地域に限定（原則禁止）。
        </div>
      </div>
    )
  },
  {
    id: 16,
    category: "まちづくり3法 2",
    question: "「まちづくり3法」に関する記述として、最も適切なものはどれか。",
    options: [
      { id: 'ア', text: "中心市街地活性化法では、各市町村が基本計画を作成し、内閣総理大臣がそれを認定することで、国による各種の支援措置を市町村等が受けられる。" },
      { id: 'イ', text: "大規模小売店舗立地法の規制対象は、店舗面積が1,000平方メートルを超える店舗を持つ、全ての小売業である。" },
      { id: 'ウ', text: "中心市街地活性化法では、各都道府県が中心市街地活性化の基本方針を作成し、各市町村が、その基本方針に基づき基本計画を作成する。" },
      { id: 'エ', text: "大規模小売店舗立地法の規制対象となる店舗は、出店する市町村の住民への説明会の開催が義務付けられている。" },
    ],
    correctAnswer: 'ア',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ア</strong> です。</p>
        <ul className="text-sm list-disc pl-5 space-y-1">
          <li><strong>ア:</strong> 適切。市町村が計画し、内閣総理大臣が認定します。</li>
          <li><strong>イ:</strong> 飲食店を除く小売業が対象です。</li>
          <li><strong>ウ:</strong> 基本方針を作成するのは「国」です。</li>
          <li><strong>エ:</strong> 「出店地域住民」への説明会です（市町村全域ではない）。</li>
        </ul>
      </div>
    )
  },
  {
    id: 17,
    category: "まちづくり3法 3",
    question: "都市計画法に関する記述として、最も不適切なものはどれか。",
    options: [
      { id: 'ア', text: "都市計画法の「第一種低層住居専用地域」に定められた用途地域において、住居を兼ねていれば、床面積が50平方メートルまでの一定条件の店舗は建設が可能である。" },
      { id: 'イ', text: "市街化区域とは、都市計画区域のうち、すでに市街地になっている地域や今後計画的に市街化する地域のことである。" },
      { id: 'ウ', text: "準都市計画区域とは、都市計画区域のうち、乱開発が懸念される地域を都道府県が指定した地域のことである。" },
      { id: 'エ', text: "「準工業地域」では、床面積10,000平方メートルを超える規模の商業施設の出店が可能である。" },
    ],
    correctAnswer: 'ウ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>ウ</strong> です。</p>
        <p><strong>ウ</strong> は不適切です。準都市計画区域は「都市計画区域<strong>外</strong>」で、乱開発が懸念される地域を都道府県が指定したものです。</p>
      </div>
    )
  },
  {
    id: 18,
    category: "建築基準法",
    question: "建築基準法の中で用いられる、次の用語の組合せの正誤として、最も適切なものを、下記の解答群から選べ。\n\nＡ　敷地面積　－　敷地の水平投影面積\nＢ　床面積　－　建築物の各階の床面積の合計\nＣ　容積率　－　敷地面積に対する建築面積の割合",
    options: [
      { id: 'ア', text: "Ａ：誤　Ｂ：誤　Ｃ：誤" },
      { id: 'イ', text: "Ａ：正　Ｂ：誤　Ｃ：誤" },
      { id: 'ウ', text: "Ａ：正　Ｂ：誤　Ｃ：正" },
      { id: 'エ', text: "Ａ：誤　Ｂ：誤　Ｃ：正" },
    ],
    correctAnswer: 'イ',
    explanation: (
      <div className="space-y-4">
        <p>正解は <strong>イ</strong> です。</p>
        <ul className="text-sm list-disc pl-5">
          <li><strong>A: 正</strong> (敷地面積は水平投影面積)</li>
          <li><strong>B: 誤</strong> (各階の床面積の合計は「延べ面積」。床面積は各階ごとの面積)</li>
          <li><strong>C: 誤</strong> (敷地面積に対する建築面積の割合は「建ぺい率」。容積率は延べ面積の割合)</li>
        </ul>
      </div>
    )
  }
];

// ============================================================================
// コンポーネント
// ============================================================================

export default function App() {
  const [gameState, setGameState] = useState('start'); // start, quiz, result, history
  const [quizMode, setQuizMode] = useState('all'); // all, wrong, review
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]); // { questionId, isCorrect, userAnswer }
  const [history, setHistory] = useState([]);
  const [reviewItems, setReviewItems] = useState(new Set());
  
  // フィルタリングされた問題リスト
  const [activeQuestions, setActiveQuestions] = useState([]);

  // 初期化とローカルストレージ読み込み
  useEffect(() => {
    try {
      console.log('App mounted, loading data...');
      const savedHistory = localStorage.getItem('quizHistory');
      const savedReview = localStorage.getItem('reviewItems');
      
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
      
      if (savedReview) {
        setReviewItems(new Set(JSON.parse(savedReview)));
      }
    } catch (error) {
      console.error('Failed to load from localStorage', error);
      setHistory([]);
      setReviewItems(new Set());
    }
  }, []);

  // レビューリストの保存
  const toggleReviewItem = (id) => {
    const newSet = new Set(reviewItems);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setReviewItems(newSet);
    localStorage.setItem('reviewItems', JSON.stringify([...newSet]));
    console.log('Review items updated:', [...newSet]);
  };

  // クイズ開始処理
  const startQuiz = (mode) => {
    let questionsToAsk = [];
    
    if (mode === 'all') {
      questionsToAsk = [...QUIZ_DATA];
    } else if (mode === 'wrong') {
      // 過去に間違えたことがある問題
      const wrongIds = new Set();
      history.forEach(session => {
        session.answers.forEach(ans => {
          if (!ans.isCorrect) wrongIds.add(ans.questionId);
        });
      });
      questionsToAsk = QUIZ_DATA.filter(q => wrongIds.has(q.id));
    } else if (mode === 'review') {
      questionsToAsk = QUIZ_DATA.filter(q => reviewItems.has(q.id));
    }

    if (questionsToAsk.length === 0) {
      alert("該当する問題がありません。");
      return;
    }

    console.log(`Starting quiz in ${mode} mode with ${questionsToAsk.length} questions.`);
    setQuizMode(mode);
    setActiveQuestions(questionsToAsk);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setGameState('quiz');
  };

  // 回答処理
  const handleAnswer = (optionId) => {
    if (showExplanation) return;
    setSelectedAnswer(optionId);
  };

  // 判定と解説表示
  const checkAnswer = () => {
    const currentQ = activeQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQ.correctAnswer;
    
    const newAnswer = {
      questionId: currentQ.id,
      isCorrect,
      userAnswer: selectedAnswer
    };
    
    setUserAnswers([...userAnswers, newAnswer]);
    setShowExplanation(true);
  };

  // 次の問題へ
  const nextQuestion = () => {
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      finishQuiz();
    }
  };

  // クイズ終了処理
  const finishQuiz = () => {
    const score = userAnswers.filter(a => a.isCorrect).length;
    const newHistoryItem = {
      date: new Date().toISOString(),
      mode: quizMode,
      score,
      total: activeQuestions.length,
      answers: userAnswers
    };

    const newHistory = [newHistoryItem, ...history].slice(0, 50); // 最新50件保持
    setHistory(newHistory);
    localStorage.setItem('quizHistory', JSON.stringify(newHistory));
    
    setGameState('result');
    console.log('Quiz finished. Score:', score);
  };

  // --- UI Components ---

  // スタート画面
  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center justify-center gap-2">
              <BookOpen className="text-blue-600" />
              店舗立地と設計
            </h1>
            <p className="text-gray-500 mt-2">スマート問題集 3-7</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => startQuiz('all')}
              className="w-full flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition"
            >
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 text-white p-2 rounded-full"><Home size={20} /></div>
                <div className="text-left">
                  <div className="font-bold text-gray-800">すべての問題</div>
                  <div className="text-xs text-gray-500">全18問を出題</div>
                </div>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>

            <button 
              onClick={() => startQuiz('wrong')}
              className="w-full flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition"
            >
              <div className="flex items-center gap-3">
                <div className="bg-red-500 text-white p-2 rounded-full"><X size={20} /></div>
                <div className="text-left">
                  <div className="font-bold text-gray-800">弱点克服</div>
                  <div className="text-xs text-gray-500">過去に間違えた問題のみ</div>
                </div>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>

            <button 
              onClick={() => startQuiz('review')}
              className="w-full flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition"
            >
              <div className="flex items-center gap-3">
                <div className="bg-yellow-500 text-white p-2 rounded-full"><AlertCircle size={20} /></div>
                <div className="text-left">
                  <div className="font-bold text-gray-800">要復習</div>
                  <div className="text-xs text-gray-500">チェックした問題のみ ({reviewItems.size}問)</div>
                </div>
              </div>
              <ChevronRight className="text-gray-400" />
            </button>
            
            <div className="pt-4 border-t mt-4">
              <button 
                onClick={() => setGameState('history')}
                className="w-full text-center text-gray-500 text-sm hover:text-gray-800 flex items-center justify-center gap-1"
              >
                <RotateCcw size={16} /> 学習履歴を見る
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // クイズ画面
  if (gameState === 'quiz') {
    const question = activeQuestions[currentQuestionIndex];
    if (!question) return <div>Loading...</div>;

    const isLastQuestion = currentQuestionIndex === activeQuestions.length - 1;

    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-24">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setGameState('start')} className="text-gray-500 hover:text-gray-800">
              <Home size={20} />
            </button>
            <div className="text-sm font-bold text-gray-600">
              Q.{currentQuestionIndex + 1} / {activeQuestions.length}
            </div>
            <div className="w-8"></div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">
                {question.category}
              </span>
              <button 
                onClick={() => toggleReviewItem(question.id)}
                className={`ml-auto p-1 rounded-full ${reviewItems.has(question.id) ? 'text-yellow-500 bg-yellow-50' : 'text-gray-300 hover:text-gray-400'}`}
              >
                <AlertCircle size={20} fill={reviewItems.has(question.id) ? "currentColor" : "none"} />
              </button>
            </div>
            
            <h2 className="text-lg font-bold text-gray-800 whitespace-pre-wrap leading-relaxed">
              {question.question}
            </h2>

            {question.diagram && (
              <div className="mt-4">{question.diagram}</div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3 mb-6">
            {question.options.map((opt) => {
              let btnClass = "w-full p-4 rounded-lg border text-left transition relative ";
              if (showExplanation) {
                if (opt.id === question.correctAnswer) {
                  btnClass += "bg-green-100 border-green-500 text-green-900 font-bold";
                } else if (opt.id === selectedAnswer) {
                  btnClass += "bg-red-100 border-red-500 text-red-900";
                } else {
                  btnClass += "bg-gray-50 border-gray-200 text-gray-400";
                }
              } else {
                if (selectedAnswer === opt.id) {
                  btnClass += "bg-blue-50 border-blue-500 text-blue-900 shadow-sm ring-1 ring-blue-500";
                } else {
                  btnClass += "bg-white border-gray-200 hover:bg-gray-50 text-gray-700";
                }
              }

              return (
                <button 
                  key={opt.id}
                  onClick={() => handleAnswer(opt.id)}
                  disabled={showExplanation}
                  className={btnClass}
                >
                  <span className="font-bold mr-3">{opt.id}.</span>
                  {opt.text}
                  {showExplanation && opt.id === question.correctAnswer && (
                    <Check className="absolute right-4 top-4 text-green-600" size={20} />
                  )}
                  {showExplanation && opt.id === selectedAnswer && opt.id !== question.correctAnswer && (
                    <X className="absolute right-4 top-4 text-red-600" size={20} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Area */}
          {showExplanation && (
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-20 animate-fade-in-up">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="text-yellow-500" />
                <h3 className="font-bold text-gray-800">解説</h3>
              </div>
              <div className="text-sm text-gray-700 leading-relaxed">
                {question.explanation}
              </div>
            </div>
          )}

          {/* Footer Action */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-10">
            <div className="max-w-2xl mx-auto">
              {!showExplanation ? (
                <button 
                  onClick={checkAnswer}
                  disabled={!selectedAnswer}
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition"
                >
                  回答する
                </button>
              ) : (
                <button 
                  onClick={nextQuestion}
                  className="w-full bg-gray-800 text-white font-bold py-3 rounded-lg hover:bg-gray-900 transition flex items-center justify-center gap-2"
                >
                  {isLastQuestion ? '結果を見る' : '次の問題へ'} <ArrowRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 結果画面
  if (gameState === 'result') {
    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    const totalCount = userAnswers.length;
    const percentage = Math.round((correctCount / totalCount) * 100);

    const chartData = [
      { name: '正解', value: correctCount, fill: '#4ade80' },
      { name: '不正解', value: totalCount - correctCount, fill: '#f87171' },
    ];

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <Trophy className={`w-16 h-16 mx-auto mb-4 ${percentage >= 80 ? 'text-yellow-500' : 'text-gray-400'}`} />
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">結果発表</h2>
          <div className="text-4xl font-bold text-blue-600 mb-6">
            {correctCount} <span className="text-xl text-gray-500">/ {totalCount}</span>
          </div>

          <div className="h-48 w-full mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <p className="text-gray-600 mb-8">
            {percentage >= 80 ? "素晴らしい成績です！" : "復習リストを活用して弱点を克服しましょう。"}
          </p>

          <div className="space-y-3">
            <button 
              onClick={() => startQuiz('wrong')}
              className="w-full py-3 bg-red-50 text-red-700 font-bold rounded-lg border border-red-200 hover:bg-red-100 transition"
            >
              間違えた問題を解き直す
            </button>
            <button 
              onClick={() => setGameState('start')}
              className="w-full py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 transition"
            >
              ホームに戻る
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 履歴画面
  if (gameState === 'history') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center mb-6">
            <button onClick={() => setGameState('start')} className="p-2 bg-white rounded-full shadow-sm mr-4">
              <Home size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-800">学習履歴</h2>
          </div>

          <div className="space-y-4">
            {history.length === 0 ? (
              <div className="text-center text-gray-500 py-10">履歴がまだありません</div>
            ) : (
              history.map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">
                      {new Date(item.date).toLocaleString()}
                    </div>
                    <div className="font-bold text-gray-700">
                      {item.mode === 'all' ? '全問' : item.mode === 'wrong' ? '弱点克服' : '要復習'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-blue-600">
                      {item.score}/{item.total}
                    </div>
                    <div className="text-xs text-gray-400">正解率 {Math.round((item.score/item.total)*100)}%</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}