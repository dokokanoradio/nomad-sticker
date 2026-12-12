// DOMオブジェクトに対する処理(取得)

// インポート
import {
    TYPES_OF_STICKERS,
    ID_RESULTAREA,
    CLASS_SELECT_TARGET,
    ID_TWEETLINK,
    ID_RESET,
    ID_COPY
} from "./constants"; // 定数類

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
const getResultAreaElement = (): HTMLTextAreaElement | null => {
    const resultArea = document.getElementById(ID_RESULTAREA);

    // 失敗時はnullを返す
    return resultArea instanceof HTMLTextAreaElement ? resultArea : null;
};

// select要素を取得する
const getSelectElementArray = (): HTMLSelectElement[] => {
    // Arrayに変換して取得する
    const selectElementArray = Array.from(
        // セレクタとしてselect要素を明示的に指定しているためHTMLSelectElementにキャスト可
        document.querySelectorAll<HTMLSelectElement>(`select.${CLASS_SELECT_TARGET}`)
    );

    // 取得できない場合は要素数0の為常に非nullである
    return selectElementArray;
};

// tweetリンク取得
const getTweetLinkElement = (): HTMLAnchorElement | null => {
    const tweetLink = document.getElementById(ID_TWEETLINK);

    // 失敗時はnullを返す
    return tweetLink instanceof HTMLAnchorElement ? tweetLink : null;
};

// リセットボタン取得
const getResetButtonElement = (): HTMLButtonElement | null => {
    const resetButton = document.getElementById(ID_RESET);

    // 失敗時はnullを返す
    return resetButton instanceof HTMLButtonElement ? resetButton : null;
};

//コピーボタン取得
const getCopyButtonELement = (): HTMLButtonElement | null => {
    const copyButton = document.getElementById(ID_COPY);

    // 失敗時はnullを返す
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
    if (selectElementArray.length != TYPES_OF_STICKERS) return null; // 非nullなので枚数を確認
    if (!tweetLink) return null;
    if (!resetButton) return null;
    if (!copyButton) return null;

    // チェックを通った場合のみDomObjを返す
    return {
        resultArea: resultArea,
        selectElementArray: selectElementArray,
        tweetLink: tweetLink,
        resetButton: resetButton,
        copyButton: copyButton,
    };
};
