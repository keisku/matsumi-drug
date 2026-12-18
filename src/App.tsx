import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router';
import { Header, Footer, Hero, About, Services, ConsultationStep, Access } from './components';

const AboutPage = lazy(() => import('./components/AboutPage').then(({ AboutPage }) => ({ default: AboutPage })));
const Catalog = lazy(() => import('./components/Catalog').then(({ Catalog }) => ({ default: Catalog })));
const KyushinKannouganki = lazy(() =>
  import('./components/products/KyushinKannouganki').then(({ KyushinKannouganki }) => ({ default: KyushinKannouganki })),
);
const YakukenBiorinck = lazy(() =>
  import('./components/products/YakukenBiorinck').then(({ YakukenBiorinck }) => ({ default: YakukenBiorinck })),
);
const YakukenBiorinckBCEx = lazy(() =>
  import('./components/products/YakukenBiorinckBCEx').then(({ YakukenBiorinckBCEx }) => ({ default: YakukenBiorinckBCEx })),
);
const BlogList = lazy(() => import('./components/blog/BlogList').then(({ BlogList }) => ({ default: BlogList })));
const BlogArticle = lazy(() => import('./components/blog/BlogArticle').then(({ BlogArticle }) => ({ default: BlogArticle })));

function NavigationScroll() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const id = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => window.clearTimeout(id);
  }, [location]);
  return null;
}

const page = (children: ReactNode) => <main>{children}</main>;

const home = page(
  <>
    <Hero />
    <About />
    <Services />
    <ConsultationStep />
    <Access />
  </>
);

const loadingPage = (
  <main className="route-loading">
    <p className="container" role="status">ページを読み込み中です…</p>
  </main>
);

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <NavigationScroll />
      <Header />
      <Suspense fallback={loadingPage}>
        <Routes>
          <Route path="/" element={home} />
          <Route path="/about" element={page(<AboutPage />)} />
          <Route path="/catalog" element={page(<Catalog />)} />
          <Route path="/products/kyushin-kannouganki" element={page(<KyushinKannouganki />)} />
          <Route path="/products/yakuken-biorinck" element={page(<YakukenBiorinck />)} />
          <Route path="/products/yakuken-biorinck-bcex" element={page(<YakukenBiorinckBCEx />)} />
          <Route path="/blog" element={page(<BlogList />)} />
          <Route path="/blog/:slug" element={page(<BlogArticle />)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
