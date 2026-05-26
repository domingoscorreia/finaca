import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { FinanceProvider } from "./context/FinanceContext";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { Onboarding } from "./pages/Onboarding";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { AddTransaction } from "./pages/Add";
import { Budget } from "./pages/Budget";
import { Goals } from "./pages/Goals";
import { Investments } from "./pages/Investments";
import { Reports } from "./pages/Reports";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";

function Protected({ children }: { children: React.ReactNode }) {
  const authed = localStorage.getItem("finanai:authed") === "1";
  if (!authed) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <FinanceProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
              <Route path="/transactions" element={<Protected><Layout><Transactions /></Layout></Protected>} />
              <Route path="/add" element={<Protected><Layout><AddTransaction /></Layout></Protected>} />
              <Route path="/budget" element={<Protected><Layout><Budget /></Layout></Protected>} />
              <Route path="/goals" element={<Protected><Layout><Goals /></Layout></Protected>} />
              <Route path="/investments" element={<Protected><Layout><Investments /></Layout></Protected>} />
              <Route path="/reports" element={<Protected><Layout><Reports /></Layout></Protected>} />
              <Route path="/profile" element={<Protected><Layout><Profile /></Layout></Protected>} />
              <Route path="/settings" element={<Protected><Layout><Settings /></Layout></Protected>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </FinanceProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
