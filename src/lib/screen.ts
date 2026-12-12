// 画面更新処理

// インポート
import { STICKERS } from "../lib/constants"; // 定数類
import type { DomObj } from "./dom"; // DOM型定義
import {
    setResultText,
    getResultText,
    resetSelect,
    getStickerNumArray,
    enableTweetLink,
    disableTweetLink,
    enableCopyButton,
    disableCopyButton,
} from "../lib/domop"; // DOM操作関数

// 型定義
// ステッカーのデータ型
type StickerDataType = {
    label: string; // ラベル
    num: number; // 枚数
};

// 関数

// tweetをインテントURI用にエンコードする
// タグを付けることを考慮して改行で終わっていない場合は改行を付加する。
const encodeForTweet = (tweet: string): string => {
    return encodeURIComponent(tweet.endsWith("\n") ? tweet : tweet + "\n")
};

//  インテント用のURIを取得する
const getIntentURI = (tweet: string): string => {
    return `https://twitter.com/intent/tweet?text=${encodeForTweet(tweet)}&hashtags=ラジオノマド`
};

// tweet用Linkタグの更新
const updateTweetLink = (dom: DomObj, tweet: string): void => {
    // tweetが存在するかで有効・無効を切り分ける
    tweet ? enableTweetLink(dom, getIntentURI(tweet)) : disableTweetLink(dom)
};

// コピーボタンの更新
const updateCopyButton = (dom: DomObj, targetText: string): void => {
    // テキストが存在するか否かで有効・無効が決まる
    // ※テキストが空文字(初期状態)では有効化する意味が無いため
    targetText ? enableCopyButton(dom) : disableCopyButton(dom);
};

// N周目コンプリートの文字列生成
const getNthCompleteText = (nth: number): string => {
    // 最大==最小、すなわち全種類コンプリートの場合
    // 注：全部0枚の場合は空文字なので1枚以上の場合のみ

    // 1週目と2週目以降で変える部分の文字列
    // コンプリートN周目(全部1枚持ってたら1周目、2枚だったら2周目)
    const nthCompleteText: string = nth >= 2 ? `【${nth}周目】` : "";

    // コンプリート達成文字列を返して終わる
    return `ノマドステッカーコンプリート${nthCompleteText}達成🎉`;
};

// 画面更新関数
const getExchangeText = (dom: DomObj): string => {
    // コンポーネントからステッカーの枚数だけ取り出す
    const numArray: ReadonlyArray<number> = getStickerNumArray(dom);

    // ステッカーの最大枚数を調べる
    const maxNum = numArray.reduce((a, b) => Math.max(a, b));

    // 1枚も持っているものが無い(全部0枚)の場合は初期状態扱いで空文字。
    if (maxNum <= 0) return "";

    // ステッカーの最小枚数を調べる
    const minNum = numArray.reduce((a, b) => Math.min(a, b));

    if (minNum == maxNum) return getNthCompleteText(minNum);

    // ステッカーを集めている場合

    // コンプリート何周目を目指しているか？
    // 最低枚数が0ならば1周目、1ならば2周目となる
    const targetNth = minNum + 1;

    // ステッカーデータの配列生成
    const stickerDataArray: ReadonlyArray<Readonly<StickerDataType>> =
        numArray.map((s, i) => ({ label: STICKERS[i], num: s }));

    // 枚数が異なる
    const isWantArray: ReadonlyArray<Readonly<StickerDataType>> =
        stickerDataArray.filter((v) => v.num < targetNth); // 枚数 < nthのカードを探している
    const isRemArray: ReadonlyArray<Readonly<StickerDataType>> =
        stickerDataArray.filter((v) => v.num > targetNth); // 枚数 > nthなら交換可能

    // 求の文字列
    const WantStr =
        isWantArray.length > 0
            ? isWantArray.map((v) => v.label).join("、")
            : "なし";

    // 譲の文字列
    const RemStr =
        isRemArray.length > 0
            ? isRemArray.map((v) => `${v.label}×${v.num - targetNth}`).join("、")
            : "なし";

    // 出力するテキスト
    return (
        "ノマドステッカー交換希望！\n" +
        "【求】\n" +
        `${WantStr}\n` +
        "【譲】\n" +
        RemStr
    );
};

// 画面更新関数
export const updateScreen = (dom: DomObj): void => {
    // テキスト取得
    const exchangeText = getExchangeText(dom);

    // テキストエリア更新
    setResultText(dom, exchangeText);

    // tweetLink更新
    updateTweetLink(dom, exchangeText);

    // コピーボタン更新
    updateCopyButton(dom, exchangeText);
};

// Select変更時のイベントリスナー(関数)を返す関数
export const getOnChangeSelectFunc = (dom: DomObj): () => void => {
    // Select変更時の処理
    // Select変更時は画面更新のみ行えばよい
    const onChangeSelect = (): void => updateScreen(dom);

    return onChangeSelect;
};

// リセットボタンクリック時のイベントリスナー(関数)を返す関数
export const getOnClickResetFunc = (dom: DomObj): () => void => {
    // リセットボタンクリック時の処理
    const onClickReset = (): void => {
        // selectをリセットする
        resetSelect(dom);

        // 画面更新を実行
        updateScreen(dom);
    };

    return onClickReset;
};

// コピーボタンクリック時の非同期イベントリスナー(関数)を返す関数
export const getOnClickCopyFunc = (dom: DomObj): () => Promise<void> => {
    // コピーボタンクリック時の処理(非同期関数)
    const onClickCopy = async () => {
        try {
            await navigator.clipboard.writeText(getResultText(dom));
        } catch (error) { }
    };

    return onClickCopy;
};
