import LocationDirectory from './components/LocationDirectory';
import { BrowserRouter } from "react-router-dom";
import { Suspense } from "react";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import SeoHeadManager from "@/components/feature/SeoHeadManager";
import PageFallback from "@/components/base/PageFallback";

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <SeoHeadManager />
        <Suspense fallback={<PageFallback />}>
          <AppRoutes />
        </Suspense>
          <LocationDirectory />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;