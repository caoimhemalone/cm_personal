import { Outlet, Route, Routes } from 'react-router';
import Footer from './components/Footer';
import Header from './components/Header';
import AboutPage from './pages/AboutPage';
import ExperiencePage from './pages/ExperiencePage';
import HomePage from './pages/HomePage';
import PhotographyPage from './pages/PhotographyPage';
import ProjectPage from './pages/ProjectPage';
import ProjectsPage from './pages/ProjectsPage';
import PrivacyPage from './pages/PrivacyPage';
import CookieConsent from './components/CookieConsent';
import GoogleAnalytics from './components/GoogleAnalytics';


function SiteLayout() {
  return (
    <div className='min-h-screen bg-army-black text-tech-white'>
      <GoogleAnalytics />
      <Header />

      <main className='mx-auto max-w-5xl px-6 py-12 sm:py-20'>
        <Outlet />
      </main>

      <Footer />
      <CookieConsent />
    </div>
  )
}

function App() {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('crash')) {
    throw new Error('Test crash: error boundary is working')
  }

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-me" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path='/photography' element={<PhotographyPage />} />
        <Route path='/experience' element={<ExperiencePage />} />
        <Route path='/privacy-policy' element={<PrivacyPage />} />
      </Route>
    </Routes>
  )
}

export default App
