import type { CategoryId } from '../types';

export type Language = 'en' | 'ja';

// English is the "shape" of the dictionary. Japanese must have exactly the
// same keys: TypeScript shows an error if one is missing.
const en = {
  tabs: { expenses: 'Expenses', summary: 'Summary', rates: 'Rates' },
  languageButton: '日本語', // shows the language you switch TO
  categories: {
    food: 'Food',
    transport: 'Transport',
    shopping: 'Shopping',
    bills: 'Bills',
    health: 'Health',
    fun: 'Fun',
    other: 'Other',
  } as Record<CategoryId, string>,
  list: {
    spentThisMonth: 'Spent this month',
    expenseCount: (n: number) => (n === 1 ? '1 expense' : `${n} expenses`),
    empty: 'No expenses this month yet. Tap + to add one.',
    add: 'Add expense',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
  },
  summary: {
    total: 'Total',
    byCategory: 'By category',
    lastSixMonths: 'Last 6 months',
    noExpenses: 'No expenses in this month.',
  },
  rates: {
    showTotalsIn: 'Show totals in',
    converter: 'Converter',
    amount: 'Amount',
    exchangeRates: 'Exchange rates',
    fallback: 'Built-in rough rates (go online once to update)',
    updated: (when: string) => `Updated ${when}`,
    saved: (when: string) => `Saved rates from ${when}`,
    failed: 'Could not update rates. Using saved rates.',
    update: 'Update rates',
  },
  form: {
    newTitle: 'New expense',
    editTitle: 'Edit expense',
    title: 'Title',
    titlePlaceholder: 'e.g. Ramen lunch',
    amount: 'Amount',
    category: 'Category',
    date: 'Date',
    note: 'Note (optional)',
    notePlaceholder: 'Anything to remember',
    add: 'Add expense',
    save: 'Save changes',
    delete: 'Delete',
    deleteConfirmWeb: 'Tap again to delete',
    deleteAlertTitle: 'Delete expense',
    deleteAlertMessage: (title: string) => `Delete "${title}"?`,
    cancel: 'Cancel',
    errors: {
      title: 'Please enter a title.',
      amount: 'Please enter an amount above 0.',
      date: 'Date must look like 2026-12-31.',
    },
  },
};

export type Strings = typeof en;

const ja: Strings = {
  tabs: { expenses: '支出', summary: 'まとめ', rates: 'レート' },
  languageButton: 'EN',
  categories: {
    food: '食費',
    transport: '交通',
    shopping: '買い物',
    bills: '光熱費・請求',
    health: '医療',
    fun: '娯楽',
    other: 'その他',
  },
  list: {
    spentThisMonth: '今月の支出',
    expenseCount: (n: number) => `${n}件`,
    empty: '今月の支出はまだありません。＋をタップして追加してください。',
    add: '支出を追加',
    previousMonth: '前の月',
    nextMonth: '次の月',
  },
  summary: {
    total: '合計',
    byCategory: 'カテゴリ別',
    lastSixMonths: '過去6か月',
    noExpenses: 'この月の支出はありません。',
  },
  rates: {
    showTotalsIn: '合計の表示通貨',
    converter: '通貨換算',
    amount: '金額',
    exchangeRates: '為替レート',
    fallback: '内蔵のおおよそのレート（一度オンラインにすると更新されます）',
    updated: (when: string) => `${when} に更新`,
    saved: (when: string) => `保存済みのレート（${when}）`,
    failed: 'レートを更新できませんでした。保存済みのレートを使っています。',
    update: 'レートを更新',
  },
  form: {
    newTitle: '新しい支出',
    editTitle: '支出を編集',
    title: 'タイトル',
    titlePlaceholder: '例：ラーメンランチ',
    amount: '金額',
    category: 'カテゴリ',
    date: '日付',
    note: 'メモ（任意）',
    notePlaceholder: '覚えておきたいこと',
    add: '支出を追加',
    save: '変更を保存',
    delete: '削除',
    deleteConfirmWeb: 'もう一度タップして削除',
    deleteAlertTitle: '支出を削除',
    deleteAlertMessage: (title: string) => `「${title}」を削除しますか？`,
    cancel: 'キャンセル',
    errors: {
      title: 'タイトルを入力してください。',
      amount: '0より大きい金額を入力してください。',
      date: '日付は 2026-12-31 の形式で入力してください。',
    },
  },
};

export const STRINGS: Record<Language, Strings> = { en, ja };

/** Locale tag for Intl / toLocaleString. */
export const LOCALE: Record<Language, string> = { en: 'en-US', ja: 'ja-JP' };
