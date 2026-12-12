// DOMオブジェクトに対する処理(操作)

// インポート
import { MAX_NUM_STICKER } from "./constants"; // 定数類
import type { DomObj } from "./dom"; // DOM型定義

// 関数

// 結果のテキストを設定する
export const setResultText = (dom: DomObj, resultText: string): void => {
    // テキストをクリアする場合を考慮して空文字の場合も書き込む
    dom.resultArea.value = resultText;
};

// 結果のテキストを取得する
export const getResultText = (dom: DomObj): string => {
    return dom.resultArea.value;
};

// Selectの選択内容をリセットする
export const resetSelect = (dom: DomObj): void => {
    // indexを0に設定することでリセットする。
    dom.selectElementArray.forEach((e) => (e.selectedIndex = 0))
};

// ステッカーの枚数を配列で返す
export const getStickerNumArray = (dom: DomObj): number[] => {
    return dom.selectElementArray.map((s) => {
        const num = Number(s.value); // ステッカーの枚数

        if (Number.isSafeInteger(num) && 0 <= num && num <= MAX_NUM_STICKER) {
            // チェックが通った場合は対応する数値を返す
            return num;
        }
        else {
            // 値が不正な場合は0とする
            return 0;
        }
    });
};

// tweetLinkの有効化(URI設定)
export const enableTweetLink = (dom: DomObj, targetURI: string): void => {
    const tweetLink = dom.tweetLink; // 操作対象のtweetLink

    // URLを設定してボタンを有効にする
    tweetLink.setAttribute("href", targetURI);
    tweetLink.classList.add("btn-info");
    tweetLink.classList.remove("btn-disabled");
};

// tweetLinkの無効化
export const disableTweetLink = (dom: DomObj): void => {
    const tweetLink = dom.tweetLink; // 操作対象のtweetLink

    // ボタンを無効化しURIを削除する
    tweetLink.classList.add("btn-disabled");
    tweetLink.classList.remove("btn-info");
    tweetLink.removeAttribute("href"); // href削除してジャンプできないようにする
};

// コピーボタンの有効化
export const enableCopyButton = (dom: DomObj): void => {
    const copyButton = dom.copyButton; // 操作対象のコピーボタン

    // コピーボタン有効化(クラスの設定)
    copyButton.classList.add("btn-success");
    copyButton.classList.remove("btn-disabled");
};

// コピーボタンの無効化
export const disableCopyButton = (dom: DomObj): void => {
    const copyButton = dom.copyButton; // 操作対象のコピーボタン

    // コピーボタン無効化(クラスの設定)
    copyButton.classList.add("btn-disabled");
    copyButton.classList.remove("btn-success");
};
