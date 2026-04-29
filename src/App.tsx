import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StarterKitPage } from './pages/StarterKitPage';
import { PlugPlayHubPage } from './pages/plug-play/PlugPlayHubPage';
import { OnePanelKitsPage } from './pages/plug-play/OnePanelKitsPage';
import { TwoPanelKitsPage } from './pages/plug-play/TwoPanelKitsPage';
import { WithBatteryPage } from './pages/plug-play/WithBatteryPage';
import { I18nProvider } from './lib/i18n';
import { SolarSetsHubPage } from './pages/solar-sets/SolarSetsHubPage';
import { StarterKitsPage } from './pages/solar-sets/StarterKitsPage';
import { FourSixPanelPage } from './pages/solar-sets/FourSixPanelPage';
import { EightTwelvePanelPage } from './pages/solar-sets/EightTwelvePanelPage';
import { SetupFinderPage } from './pages/solar-sets/SetupFinderPage';
import { CompareBatteriesPage } from './pages/CompareBatteriesPage';
import { BatteryUpgradePage } from './pages/BatteryUpgradePage';
import { BatteryStorageHubPage } from './pages/BatteryStorageHubPage';
import { BatterySetupFinderPage } from './pages/BatterySetupFinderPage';
import { MountingAccessoriesPage } from './pages/MountingAccessoriesPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CheckoutResultPage } from './pages/CheckoutResultPage';
import { AccountLoginPage } from './pages/account/AccountLoginPage';
import { AccountRegisterPage } from './pages/account/AccountRegisterPage';
import { AccountPage } from './pages/account/AccountPage';
import { ContactQuotePage } from './pages/ContactQuotePage';
import { DatasheetsPage } from './pages/DatasheetsPage';
import { SolarStorageAdvisor2027Page } from './pages/SolarStorageAdvisor2027Page';

function App() {
  return (
    <I18nProvider>
      <CartProvider>
        <AuthProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/checkout/result" element={<CheckoutResultPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/account/login" element={<AccountLoginPage />} />
                <Route path="/account/register" element={<AccountRegisterPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/zonvia-1780w-solar-starter-kit" element={<StarterKitPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/plug-and-play-solar" element={<PlugPlayHubPage />} />
                <Route path="/plug-and-play-solar/1-panel-kits" element={<OnePanelKitsPage />} />
                <Route path="/plug-and-play-solar/2-panel-kits" element={<TwoPanelKitsPage />} />
                <Route path="/plug-and-play-solar/with-battery" element={<WithBatteryPage />} />
                <Route path="/solar-sets" element={<SolarSetsHubPage />} />
                <Route path="/solar-sets/starter-kits" element={<StarterKitsPage />} />
                <Route path="/solar-sets/4-6-panel-sets" element={<FourSixPanelPage />} />
                <Route path="/solar-sets/8-12-panel-sets" element={<EightTwelvePanelPage />} />
                <Route path="/solar-sets/setup-finder" element={<SetupFinderPage />} />
                <Route path="/battery-storage" element={<BatteryStorageHubPage />} />
                <Route path="/battery-storage/compare" element={<CompareBatteriesPage />} />
                <Route path="/battery-storage/upgrade" element={<BatteryUpgradePage />} />
                <Route path="/battery-storage/setup-finder" element={<BatterySetupFinderPage />} />
                <Route path="/mounting-accessories" element={<MountingAccessoriesPage />} />
                <Route path="/contact" element={<ContactQuotePage />} />
                <Route path="/datasheets" element={<DatasheetsPage />} />
                <Route path="/solar-storage-advisor-2027" element={<SolarStorageAdvisor2027Page />} />
                <Route path="/home-battery-storage" element={<Navigate to="/battery-storage" replace />} />
                <Route path="/solar-kits" element={<Navigate to="/solar-sets" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </CartProvider>
    </I18nProvider>
  );
}

export default App;
