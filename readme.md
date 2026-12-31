

## 作品の概要
この作品は元旦に寝坊してしまい、初日の出を見ることができなかった人のために、疑似日の出を見せるものである。

## 作品のオリジナルな点(工夫した点)
この作品はドラえもんのひみつ道具「初日の出ジオラマ」に着想を得ている。原作では、ジオラマの形式で日の出を再現していたが、本作ではウェブサイトという形式での再現を目指した。  
ウェブサイトで日の出を再現するために、JavaScriptによるボタンの入力処理や、CSSによるアニメーションなどを工夫した。JavaScriptでは、ボタンの入力時にclassList.toggleを用いてCSSにあるクラスの有無を切り替えるようにし、それによってCSS側のtransitionが働き、アニメーションが始まるようにした。  
さらに、オリジナル要素として、日の出のアニメーションの後に「Happy New Year!」というテキストを表示するようにした。

## 完成しているか
本作はこれで完成としている。  
しかし、日の出をもとに戻すときのアニメーションは、完了までに25秒かかり、すぐにやり直したい場合はもどかしさを感じる原因となってしまう。また、元に戻すとき「Happy New Year!」のテキストが最後まで消えずに残るため、それももどかしさにつながると考えている。  
以上のことから、必要な機能は備わっており作品として成立してはいるものの、まだ改良の余地が多く残っているといえるだろう。  

## 使用した技術の名称やツール名
- HTML
- CSS
- JavaScript

## 作品の動作環境
- OS：Windows 11
- ブラウザ：Google Chrome（バージョン 158.0.8127.109）

## 作品の内容
本作はHTMLで動くfileで、初日の出を再現したものである。
ページを開くと、「THE HINODE」というタイトルと作品の説明、日の出を映す画面、そして「日の出を見る」と書かれたボタンがある。ボタンを押すと日の出が始まり、「戻す」ボタンで元に戻すことができる。日の出が終わると「Happy New Year!」というテキストが表示される。

## 動作例
ページを開くと以下のように表示される。
![hinode_1](hinode_1.png)
「日の出を見る」を押すと日が昇り、以下のように表示される。
![hinode_2](hinode_2.png)

## 動作例に対する妥当性の考察
寝坊してしまい、初日の出を見ることができなかった人のために、疑似日の出を見せるという目的に対し、日の出を見せることに成功しているため目的に対する適合性はあると考えた。  
すべてのアニメーションをscene.sunriseの有無で判断しており、viewportの設定や、sceneクラスでoverflowは隠すようにしているため意図しない動きは少ないと考えた。

## 参考文献

<div style="padding-left: 2.5em; text-indent: -2.5em; line-height: 1.6;">

[1] 藤子・F・不二雄, “ぐ〜たらお正月セット,” ドラえもん, vol.35, p.34, 小学館, 東京都, 2019.

[2] 原 雄大 (@Yudai-HARA), “まずこれを書け！ モダンなCSSの「黄金テンプレート」【2026年4月版】,” https://qiita.com/Yudai-HARA/items/e403bbfd4d584a0ce04f, 2026年12月30日参照.

[3] MDN Web Docs, “開発者による、開発者のためのリソース,” https://developer.mozilla.org/ja/, 2026年12月30日参照.

[4] irie, “HTMLタグ一覧,” https://www.fureai.or.jp/~irie/html-tag/, 2026年12月30日参照.

[5] 高橋永治（AEG NETWORK）, “TAG index - HTML & CSS Web制作リファレンス” https://www.tagindex.com/, 2026年12月30日参照.

[6] Mou Mou (@JetNel0), “【CSS】最低限の見た目にするためにコンテンツを画面の中心にしたいだけです。,” https://qiita.com/JetNel0/items/7e089161ff701f2c0827, 2026年12月30日参照.

[7] @ushi_osushi, “【CSS】position: absoluteの中央寄せ方法まとめ,” https://qiita.com/ushi_osushi/items/d9f0c8990b2e807969d2, 2026年12月30日参照.

[8] サルワカ, “CSSで円を描く方法：文字を中央配置するには？枠線のつけ方は？,” https://saruwakakun.com/html-css/basic/circle, 2026年12月30日参照.

[9] 佐々木雄太, “【JavaScript入門】getElementByIdの使い方をわかりやすく徹底解説,” https://techmania.jp/blog/javascript-getelementbyid/, 2026年12月30日参照.

[10] @Amanzo, “javascriptを基本から ① ボタンクリック時、何かjavascript（alert()メソッド）を実行する,” https://qiita.com/Amanzo/items/c6ea9ccc76c07ff2647c, 2026年12月30日参照.

[11] @tomokichi_ruby, “【JavaScript】classListの使い方まとめ(add.remove.contains.toggle),” https://qiita.com/tomokichi_ruby/items/2460c5902d19b81cace5, 2026年12月30日参照.

[12] fumiya(@fumu238), “CSSをある程度使えるようになった人が覚えたいtransitionプロパティの使い方,” https://qiita.com/fumu238/items/6da8cc5c10659018d057, 2026年12月30日参照.

[13] minamikawa1990, “JavaScriptで押したボタンの文字を変更する方法,” https://qiita.com/minamikawa1990/items/9015b551dc4bd6ee4b94, 2026年12月30日参照.

[14] @ist-t-s, “すっきり書きたい JavaScriptの条件分岐,” https://qiita.com/ist-t-s/items/e2bf11fcf1645623235f, 2026年12月30日参照.

</div>