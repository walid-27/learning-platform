import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { StudyProvider } from './hooks/useStudy';
import { ThemeProvider } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Larger pages are loaded on demand (the PDF viewer alone is several hundred KB).
const ModulePage = lazy(() => import('./pages/ModulePage'));
const ViewerPage = lazy(() => import('./pages/ViewerPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const MySpacePage = lazy(() => import('./pages/MySpacePage'));
const AveragePage = lazy(() => import('./pages/AveragePage'));
const SummaryPage = lazy(() => import('./pages/SummaryPage'));

export function App() {
  return (
    <ThemeProvider>
      <StudyProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<HomePage />} />
              <Route path="modules/:moduleId" element={<ModulePage />} />
              <Route path="view/:fileId" element={<ViewerPage />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="me" element={<MySpacePage />} />
              <Route path="moyenne" element={<AveragePage />} />
              <Route path="resume/:summaryId" element={<SummaryPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </StudyProvider>
    </ThemeProvider>
  );
}
