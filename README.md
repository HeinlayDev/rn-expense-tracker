# Expense Tracker (React Native + Expo)

A small mobile app to track daily spending in **Japanese yen (JPY), Thai baht (THB) and Myanmar kyat (MMK)**.
Add an expense in any of the three currencies, and see monthly totals and charts in the currency you choose.

Built with Expo SDK 58, Expo Router, TypeScript and AsyncStorage.

## Features

- Add, edit and delete expenses (title, amount, currency, category, date, note)
- Data is saved on the phone with AsyncStorage, so it stays after closing the app
- Monthly list with a month switcher and a total for the month
- Summary screen: spending by category and the last 6 months, as simple bar charts
- Live exchange rates from a free API (no key), cached on the phone
- Works offline: uses the saved rates, or rough built-in rates on the very first launch
- Quick converter between JPY, THB and MMK
- Japanese / English: tap the 日本語 / EN button in the header (the choice is saved)
- Unit tests for the money maths and a smoke test of the whole app (Jest + Testing Library)

## Run it on your phone (Expo Go)

1. Install **Expo Go** from the App Store or Google Play.
2. On your computer (Node 20 or newer):

   ```bash
   npm install
   npx expo start
   ```

3. Scan the QR code: with the Camera app on iPhone, or inside Expo Go on Android.
   The phone and computer must be on the same Wi-Fi. If they are not, run `npx expo start --tunnel`.

Other commands:

```bash
npm test            # run the tests
npm run typecheck   # TypeScript check
npx expo start --web  # open it in a browser
```

## Folder structure

```
src/
  app/                      Screens. Every file here is a route (Expo Router)
    _layout.tsx             Root stack + the data provider
    (tabs)/_layout.tsx      Bottom tabs
    (tabs)/index.tsx        Expenses list for one month
    (tabs)/summary.tsx      Charts: by category, last 6 months
    (tabs)/rates.tsx        Display currency, converter, exchange rates
    expense/[id].tsx        Add form (id = "new") and edit form
  components/               Reusable UI: BarChart, CurrencyPicker, DateField, ...
  context/ExpensesContext.tsx   App state (expenses, currency, rates) in one place
  i18n/                     Japanese and English text, and the language switch
  lib/                      Plain functions, no React: currency, dates, stats, rates API
  storage/storage.ts        AsyncStorage read/write
  constants/                Categories and theme colors
  __tests__/                Jest tests
```

## How it works (good points for an interview)

- **State:** one React Context (`ExpensesContext`) holds the expenses, the display currency and the rates.
  Screens read it with the `useExpenses()` hook. A `useEffect` saves the list to AsyncStorage whenever it changes.
- **Money:** each expense keeps the currency it was paid in. Totals are converted at display time,
  so changing the display currency never changes saved data.
- **Conversion:** the API gives rates with USD as the base (1 USD = X). To convert, go
  `amount → USD → target`: `amount / rates[from] * rates[to]` (see `src/lib/currency.ts`).
- **Offline:** rates are cached with a timestamp. The app only asks the API again when the cache is
  older than 12 hours. If the request fails, it keeps the cached rates and shows a message.
- **Dates** are stored as `'YYYY-MM-DD'` strings, which avoids time zone bugs and makes month grouping a simple `slice(0, 7)`.
- **Charts** are plain `View`s whose size is `value / max`. No chart library needed.
- **Two languages without a library:** all text lives in `src/i18n/strings.ts`. The Japanese dictionary
  has the type of the English one, so TypeScript reports any missing translation. Screens call `useLanguage()`
  and read `t.form.title` and so on.
- **Logic is kept out of screens** (`src/lib/`), which makes it easy to unit test.

## Exchange rate source

[ExchangeRate-API open access](https://www.exchangerate-api.com/docs/free) (`open.er-api.com`), free and no key.
It updates once a day. Note: its MMK rate follows the official rate, which can be far from the market rate in Myanmar.

## Ideas to add next

- Let the user type their own MMK rate (market rate)
- Search and filter by category
- Monthly budget with a warning when close to it
- Export to CSV
- Dark mode

## License

MIT
