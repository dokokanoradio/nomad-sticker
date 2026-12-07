// 定数定義ファイル

// インポート
import pkg from "../../package.json"; // package.json
import { z } from "zod" // zod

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

// ステッカーの最高枚数(1-99枚、デフォルト9枚)
// ※最低枚数は0枚で固定
const maxNumStickerScheme = z.number().int().positive().lte(99).default(9); // スキーマ
export const MAX_NUM_STICKER = maxNumStickerScheme.parse(9); // パースしてから代入

// ステッカーの枚数のスキーマ
export const numStickerScheme = z
    .number() // nuumber型
    .int() // 整数
    .nonnegative() // 0以上
    .lte(MAX_NUM_STICKER) // 最大枚数以下
    .default(0); // 不正値のデフォルトは0にする

// DOM要素のクラス・ID類
export const ID_RESULTAREA = "resultarea"; // 結果出力用要素のID
export const CLASS_SELECT_TARGET = "card-select"; // 取得対象のselectが持つclass
export const ID_TWEETLINK = "tweetlink"; // tweetlink要素のID
export const ID_RESET = "reset"; // リセットボタン要素のID
export const ID_COPY = "copy"; // コピーボタン要素のID
