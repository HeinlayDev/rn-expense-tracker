/**
 * A smoke test of the whole app: start it, add an expense, see it in the list.
 * Uses Expo Router's test helpers and React Native Testing Library.
 */
import { fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

beforeEach(() => {
  // Pretend we are offline, so the app must fall back to built-in rates.
  globalThis.fetch = jest.fn(() => Promise.reject(new Error('offline'))) as jest.Mock;
});

it('adds an expense and shows it in the list', async () => {
  await renderRouter('./src/app');

  expect(await screen.findByText('Spent this month')).toBeTruthy();
  expect(screen.getByText(/No expenses this month yet/)).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('Add expense'));
  await fireEvent.changeText(await screen.findByPlaceholderText('e.g. Ramen lunch'), 'Ramen lunch');
  await fireEvent.changeText(screen.getByPlaceholderText('0'), '1200');
  await fireEvent.press(screen.getByText('Add expense'));

  await waitFor(() => expect(screen.getByText('Ramen lunch')).toBeTruthy());
  expect(screen.getAllByText('¥1,200').length).toBeGreaterThan(0);
});

it('shows an error for an empty form', async () => {
  await renderRouter('./src/app', { initialUrl: '/expense/new' });
  await fireEvent.press(await screen.findByText('Add expense'));
  expect(screen.getByText('Please enter a title.')).toBeTruthy();
});

it('switches the app to Japanese', async () => {
  await renderRouter('./src/app');
  expect(await screen.findByText('Spent this month')).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('Switch language / 言語を切り替え'));

  expect(await screen.findByText('今月の支出')).toBeTruthy();
  expect(screen.getAllByText('支出').length).toBeGreaterThan(0); // header and tab title
});
