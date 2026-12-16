import { I18nProvider } from '@/lib/i18n';
import { RouterProvider } from '@/lib/router';
import { ThemeProvider } from '@/lib/theme';
import { AppLayout } from './layout';
import { AppRouter } from './router';

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <RouterProvider>
          <AppLayout>
            <AppRouter />
          </AppLayout>
        </RouterProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
