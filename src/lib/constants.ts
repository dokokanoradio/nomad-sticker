// 定数定義ファイル

// インポート
import pkg from "../../package.json"; // package.json

// 公開型定義
// ステッカー配列(対象の数も決まる:8種類)
export type StickerArray = [string, string, string, string, string, string, string, string];


// 公開定数定義
// バージョン情報
export const APP_VERSION: string = pkg.version; // package.jsonの内容を参照

// ステッカーの文字と対象
export const STICKERS = ["◖", "ラ", "ジ", "オ", "ノ", "マ", "ド", "🪟"] as const satisfies StickerArray;

// ステッカーの種類
export const TYPES_OF_STICKERS = STICKERS.length;

// ステッカーの最高枚数(1以上の整数)
export const MAX_NUM_STICKER = 9;

// DOM要素のクラス・ID類
export const ID_RESULTAREA = "resultarea"; // 結果出力用要素のID
export const CLASS_SELECT_TARGET = "card-select"; // 取得対象のselectが持つclass
export const ID_TWEETLINK = "tweetlink"; // tweetlink要素のID
export const ID_RESET = "reset"; // リセットボタン要素のID
export const ID_COPY = "copy"; // コピーボタン要素のID
