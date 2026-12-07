// DOMオブジェクトに対する処理(取得・操作)

// インポート
import { TYPES_OF_STICKERS } from "./constants";

// 型定義

// DOM操作対象のリスト
export type DomObj = {
    readonly resultArea: HTMLTextAreaElement; // 結果出力用領域
    readonly selectElementArray: readonly HTMLSelectElement[]; // select要素
    readonly tweetLink: HTMLAnchorElement; // tweetボタン(風リンク)
    readonly resetButton: HTMLButtonElement; // リセットボタン
    readonly copyButton: HTMLButtonElement; // コピーボタン
};

// 関数

// 結果出力用領域を取得する
const getResultAreaElement = () => {
    const resultArea = document.getElementById("resultarea");

    return resultArea instanceof HTMLTextAreaElement ? resultArea : null;
};

// select要素を取得する
const getSelectElementArray = () => {
    // Arrayに変換して取得する
    const selectElementArray = Array.from(
        // セレクタとしてselect要素を明示的に指定しているためHTMLSelectElementにキャスト可
        document.querySelectorAll<HTMLSelectElement>("select.card-select"),
    );

    return selectElementArray;
};

// tweetリンク取得
const getTweetLinkElement = () => {
    const tweetLink = document.getElementById("tweetlink");

    return tweetLink instanceof HTMLAnchorElement ? tweetLink : null;
};

// リセットボタン取得
const getResetButtonElement = () => {
    const resetButton = document.getElementById("reset");

    return resetButton instanceof HTMLButtonElement ? resetButton : null;
};

//コピーボタン取得
const getCopyButtonELement = () => {
    const copyButton = document.getElementById("copy");

    return copyButton instanceof HTMLButtonElement ? copyButton : null;
};

// DOMオブジェクトの取得
export const getDomObj = (): DomObj | null => {
    // 各要素の取得
    const resultArea = getResultAreaElement();
    const selectElementArray = getSelectElementArray(); // arrayなので非null
    const tweetLink = getTweetLinkElement();
    const resetButton = getResetButtonElement();
    const copyButton = getCopyButtonELement();

    // ポカヨケチェック
    if (!resultArea) return null;
    if (selectElementArray.length != TYPES_OF_STICKERS) return null; // 枚数を確認
    if (!tweetLink) return null;
    if (!resetButton) return null;
    if (!copyButton) return null;

    // チェックを通った場合のみ返す
    return {
        resultArea: resultArea,
        selectElementArray: selectElementArray,
        tweetLink: tweetLink,
        resetButton: resetButton,
        copyButton: copyButton,
    };
};

// 結果のテキストを設定する
export const setResultText = (dom: DomObj, resultText: string): void => {
    // テキストをクリアする場合を考慮して空文字の場合も書き込む
    dom.resultArea.value = resultText;
};

// 結果のテキストを取得する
export const getResultText = (dom: DomObj) => {
    return dom.resultArea.value;
};

// Selectの選択内容をリセットする
export const resetSelect = (dom: DomObj) => {
    // indexを0に設定することでリセットする。
    dom.selectElementArray.forEach((e) => (e.selectedIndex = 0))
};

// tweetLinkの有効化(URI設定)
export const enableTweetLink = (dom: DomObj, targetURI: string) => {
    const tweetLink = dom.tweetLink; // 操作対象のtweetLink

    // URLを設定してボタンを有効にする
    tweetLink.setAttribute("href", targetURI);
    tweetLink.classList.add("btn-info");
    tweetLink.classList.remove("btn-disabled");
};

// tweetLinkの無効化
export const disableTweetLink = (dom: DomObj) => {
    const tweetLink = dom.tweetLink; // 操作対象のtweetLink

    // ボタンを無効化しURIを削除する
    tweetLink.classList.add("btn-disabled");
    tweetLink.classList.remove("btn-info");
    tweetLink.removeAttribute("href"); // href削除してジャンプできないようにする
};

// コピーボタンの有効化
export const enableCopyButton = (dom: DomObj) => {
    const copyButton = dom.copyButton;

    // コピーボタン有効化(クラスの設定)
    copyButton.classList.add("btn-success");
    copyButton.classList.remove("btn-disabled");
};

// コピーボタンの無効化
export const disableCopyButton = (dom: DomObj) => {
    const copyButton = dom.copyButton;

    // コピーボタン無効化(クラスの設定)
    copyButton.classList.add("btn-disabled");
    copyButton.classList.remove("btn-success");
};