import { ThemeProvider } from 'next-themes';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LandingPage />
    </ThemeProvider>
  );
}

export default App;
