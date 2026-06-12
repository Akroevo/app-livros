import { StatusBar } from 'expo-status-bar';
import BookScreen from './src/screens/BookScreen';

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <BookScreen />
    </>
  );
}
