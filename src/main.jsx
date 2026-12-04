
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';
import LoaderHandoff from './component/LoaderHandoff.jsx';

import App from './App.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfUse from './pages/TermsOfUse.jsx';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

const CurrentPage =
  pathname === '/privacy'
    ? PrivacyPolicy
    : pathname === '/terms'
      ? TermsOfUse
      : App;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LoaderHandoff>
      <CurrentPage />
    </LoaderHandoff>
  </StrictMode>
);
