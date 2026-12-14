import { lazy, Suspense } from 'react';
import { RouteError } from './components/RouteError';
import { UpdateNotice } from './components/UpdateNotice';
import { installPhoneAppZoomLock } from './lib/tabletFit';
import { createBrowserRouter, Link, Navigate, Outlet, RouterProvider } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BusinessAuthProvider } from './auth/business';
import { SuperAdminAuthProvider } from './auth/superadmin';
import { RequireBusinessAuth, StartScreen } from './layouts/BusinessLayout';
import { RequireSuperAdmin } from './layouts/SuperAdminLayout';
import { SkeletonRows } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { AppLoader } from './components/AppLoader';

// Business (tenant) pages
import { HOST_PRODUCT } from './lib/product';
const BusinessLogin = lazy(() => import('./pages/auth/BusinessLogin'));
const Register = lazy(() => import('./pages/auth/Register'));
const FuelRegister = lazy(() => import('./pages/auth/FuelAuth'));
const FuelSettings = lazy(() => import('./pages/business/FuelSetup'));
const FuelTill = lazy(() => import('./pages/business/fuel/FuelTill'));
const FuelTanks = lazy(() => import('./pages/business/fuel/FuelTanks'));
const FuelCustomers = lazy(() => import('./pages/business/fuel/FuelCustomers'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));
const Dashboard = lazy(() => import('./pages/business/Dashboard'));
const Users = lazy(() => import('./pages/business/Users'));
const Roles = lazy(() => import('./pages/business/Roles'));
const Settings = lazy(() => import('./pages/business/Settings'));
const Outlets = lazy(() => import('./pages/business/Outlets'));
const Addons = lazy(() => import('./pages/business/Addons'));
const Billing = lazy(() => import('./pages/business/Billing'));
const StockCheck = lazy(() => import('./pages/business/StockCheck'));
const Activity = lazy(() => import('./pages/business/Activity'));
const Account = lazy(() => import('./pages/business/Account'));
const Pos = lazy(() => import('./pages/business/Pos'));
const Kitchen = lazy(() => import('./pages/business/Kitchen'));
const Sales = lazy(() => import('./pages/business/Sales'));
const Products = lazy(() => import('./pages/business/Products'));
const Customers = lazy(() => import('./pages/business/Customers'));
const DocList = lazy(() => import('./pages/business/Documents').then((m) => ({ default: m.DocumentListPage })));
const DocEditor = lazy(() => import('./pages/business/Documents').then((m) => ({ default: m.DocumentEditorPage })));
const DocDetail = lazy(() => import('./pages/business/Documents').then((m) => ({ default: m.DocumentDetailPage })));
const Inventory = lazy(() => import('./pages/business/Inventory'));
const Purchasing = lazy(() => import('./pages/business/Purchasing'));
const Expenses = lazy(() => import('./pages/business/Expenses'));
const Tables = lazy(() => import('./pages/business/Tables'));
const Reports = lazy(() => import('./pages/business/Reports'));
const FlowTransactions = lazy(() => import('./pages/business/Flow').then((m) => ({ default: m.FlowTransactionsPage })));
const FlowMonths = lazy(() => import('./pages/business/Flow').then((m) => ({ default: m.FlowMonthsPage })));
const BudgetSpending = lazy(() => import('./pages/business/Budget').then((m) => ({ default: m.BudgetSpendingPage })));
const BudgetGoals = lazy(() => import('./pages/business/Budget').then((m) => ({ default: m.BudgetGoalsPage })));
const BudgetPlan = lazy(() => import('./pages/business/Budget').then((m) => ({ default: m.BudgetPlanPage })));
const BudgetMonths = lazy(() => import('./pages/business/Budget').then((m) => ({ default: m.BudgetMonthsPage })));
const BudgetLoans = lazy(() => import('./pages/business/BudgetLoans').then((m) => ({ default: m.BudgetLoansPage })));
const LoanPerson = lazy(() => import('./pages/business/BudgetLoans').then((m) => ({ default: m.LoanPersonPage })));
const BudgetReportPrint = lazy(() => import('./pages/print/BudgetReportPrint'));
const Karaoke = lazy(() => import('./pages/business/AddonPages').then((m) => ({ default: m.KaraokePage })));
const Reservations = lazy(() => import('./pages/business/AddonPages').then((m) => ({ default: m.ReservationsPage })));
const OnlineOrders = lazy(() => import('./pages/business/AddonPages').then((m) => ({ default: m.OnlineOrdersPage })));
const PrintPage = lazy(() => import('./pages/print/PrintPage'));
const StatementPrint = lazy(() => import('./pages/print/StatementPrint'));
const ReportPrint = lazy(() => import('./pages/print/ReportPrint'));
const CreditDuesPrint = lazy(() => import('./pages/print/CreditDuesPrint'));
const Credit = lazy(() => import('./pages/business/Credit'));
const QrMenu = lazy(() => import('./pages/business/QrMenu'));
const QrCardsPrint = lazy(() => import('./pages/print/QrCardsPrint'));
const DuePaymentPrint = lazy(() => import('./pages/print/DuePaymentPrint'));
const CashClosingPrint = lazy(() => import('./pages/print/CashClosingPrint'));
const CashClosings = lazy(() => import('./pages/business/CashClosing'));
const CreditNotePrint = lazy(() => import('./pages/print/CreditNotePrint'));
const PayrollPrint = lazy(() => import('./pages/print/PayrollPrint'));
const PayslipPrint = lazy(() => import('./pages/print/PayslipPrint'));
const RotaPrint = lazy(() => import('./pages/print/RotaPrint'));
const Payroll = lazy(() => import('./pages/business/Payroll'));
const ImportPage = lazy(() => import('./pages/business/Import'));
const PayrollSheet = lazy(() => import('./pages/business/PayrollSheet'));
const Rota = lazy(() => import('./pages/business/Rota'));
const PublicMenu = lazy(() => import('./pages/public/PublicMenu'));

// Super Admin pages (separate chunk + separate auth context)
const SaLogin = lazy(() => import('./pages/superadmin/Login'));
const SaDashboard = lazy(() => import('./pages/superadmin/Dashboard'));
const SaBusinesses = lazy(() => import('./pages/superadmin/Businesses'));
const SaBusinessDetail = lazy(() => import('./pages/superadmin/BusinessDetail'));
const SaPlans = lazy(() => import('./pages/superadmin/Catalog').then((m) => ({ default: m.PlansPage })));
const SaGravityPlan = lazy(() => import('./pages/superadmin/GravityPlan'));
const SaGravitySignups = lazy(() => import('./pages/superadmin/GravitySignups'));
const SaMail = lazy(() => import('./pages/superadmin/Mail'));
const SaReviews = lazy(() => import('./pages/superadmin/Reviews'));
const SaPayments = lazy(() => import('./pages/superadmin/Payments'));
const SaPhone = lazy(() => import('./pages/superadmin/Phone'));
const HkHome = lazy(() => import('./pages/superadmin/Housekeeping').then((m) => ({ default: m.HousekeepingHomePage })));
const HkAccounts = lazy(() => import('./pages/superadmin/Housekeeping').then((m) => ({ default: m.HousekeepingAccountsPage })));
const HkAccount = lazy(() => import('./pages/superadmin/Housekeeping').then((m) => ({ default: m.HousekeepingAccountPage })));
const HkPayments = lazy(() => import('./pages/superadmin/Housekeeping').then((m) => ({ default: m.HousekeepingPaymentsPage })));
const HkPlan = lazy(() => import('./pages/superadmin/Housekeeping').then((m) => ({ default: m.HousekeepingPlanPage })));
const SaPaymentsWaiting = lazy(() => import('./pages/superadmin/Payments').then((m) => ({ default: m.PaymentsWaitingPage })));
const SaAddons = lazy(() => import('./pages/superadmin/Catalog').then((m) => ({ default: m.AddonCatalogPage })));
const SaSubscriptions = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.SubscriptionsPage })));
const SaUsers = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.PlatformUsersPage })));
const SaLanguages = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.LanguagesPage })));
const SaSettings = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.PlatformSettingsPage })));
const SaActivity = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.SuperAdminActivityPage })));
const SaSecurity = lazy(() => import('./pages/superadmin/Platform').then((m) => ({ default: m.SecurityPage })));
const hub = () => import('./pages/superadmin/Hub');
const HubOverview = lazy(() => hub().then((m) => ({ default: m.HubOverviewPage })));
const HubLeads = lazy(() => hub().then((m) => ({ default: m.LeadsPage })));
const HubClients = lazy(() => hub().then((m) => ({ default: m.ClientsPage })));
const HubServices = lazy(() => hub().then((m) => ({ default: m.ServicesPage })));
const HubProjects = lazy(() => hub().then((m) => ({ default: m.ProjectsPage })));
const HubTasks = lazy(() => hub().then((m) => ({ default: m.TasksPage })));
const HubTickets = lazy(() => hub().then((m) => ({ default: m.TicketsPage })));
const HubDocuments = lazy(() => hub().then((m) => ({ default: m.HubDocumentsPage })));
const HubDocument = lazy(() => hub().then((m) => ({ default: m.HubDocumentPage })));
const HubPrint = lazy(() => import('./pages/superadmin/HubPrint'));

function Loading() {
  return <SkeletonRows rows={6} />;
}

function NotFound({ home }: { home: string }) {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
      <p className="text-6xl font-bold text-slate-200 dark:text-slate-800">404</p>
      <p className="text-lg font-semibold">{t('errors.not_found')}</p>
      <Link to={home}>
        <Button variant="secondary">{t('common.go_home')}</Button>
      </Link>
    </div>
  );
}

const withSuspense = (el: React.ReactNode) => <Suspense fallback={<Loading />}>{el}</Suspense>;

const BusinessRoot = () => (
  <BusinessAuthProvider>
    <Suspense fallback={<AppLoader />}>
      <Outlet />
    </Suspense>
  </BusinessAuthProvider>
);
const SuperAdminRoot = () => (
  <SuperAdminAuthProvider>
    <Suspense fallback={<AppLoader />}>
      <Outlet />
    </Suspense>
  </SuperAdminAuthProvider>
);

const router = createBrowserRouter([
  {
    // Super Admin domain: /superadmin/* — never linked from the business login page.
    path: '/superadmin',
    element: <SuperAdminRoot />,
    errorElement: <RouteError />,
    children: [
      { path: 'login', element: <SaLogin /> },
      { path: 'forgot-password', element: <ForgotPassword domain="superadmin" /> },
      { path: 'reset-password', element: <ResetPassword domain="superadmin" /> },
      {
        element: <RequireSuperAdmin bare />,
        children: [
          { path: 'hub/print/:id', element: withSuspense(<HubPrint />) },
          { path: 'phone', element: withSuspense(<SaPhone />) },
        ],
      },
      {
        element: <RequireSuperAdmin />,
        children: [
          { index: true, element: <Navigate to="/superadmin/hub" replace /> },
          // Main office (every project) and one project (/p/:ventureId): the same pages, filtered.
          ...(['hub', 'p/:ventureId'] as const).flatMap((b) => [
            { path: b, element: withSuspense(<HubOverview />) },
            { path: `${b}/leads`, element: withSuspense(<HubLeads />) },
            { path: `${b}/clients`, element: withSuspense(<HubClients />) },
            { path: `${b}/services`, element: withSuspense(<HubServices />) },
            { path: `${b}/jobs`, element: withSuspense(<HubProjects />) },
            { path: `${b}/tasks`, element: withSuspense(<HubTasks />) },
            { path: `${b}/tickets`, element: withSuspense(<HubTickets />) },
            { path: `${b}/quotes`, element: withSuspense(<HubDocuments kind="quote" />) },
            { path: `${b}/invoices`, element: withSuspense(<HubDocuments kind="invoice" />) },
            { path: `${b}/documents/:id`, element: withSuspense(<HubDocument />) },
          ]),
          { path: 'dashboard', element: withSuspense(<SaDashboard />) },
          { path: 'businesses', element: withSuspense(<SaBusinesses />) },
          { path: 'businesses/:id', element: withSuspense(<SaBusinessDetail />) },
          { path: 'restaurants', element: withSuspense(<SaBusinesses presetType="restaurant" />) },
          { path: 'cafes', element: withSuspense(<SaBusinesses presetType="cafe" />) },
          { path: 'retail', element: withSuspense(<SaBusinesses presetType="retail" />) },
          // Gravity (quotation & invoice generator) console.
          { path: 'gravity/accounts', element: withSuspense(<SaBusinesses product="gravity" />) },
          { path: 'gravity/accounts/:id', element: withSuspense(<SaBusinessDetail />) },
          { path: 'gravity/plans', element: withSuspense(<SaGravityPlan key="gravity" />) },
          { path: 'gravity/signups', element: withSuspense(<SaGravitySignups />) },
          { path: 'flow/signups', element: withSuspense(<SaGravitySignups product="flow" />) },
          { path: 'gravity/payments', element: withSuspense(<SaPayments product="gravity" />) },
          // Gravity Flow (income, expenses & profit) console.
          { path: 'flow/accounts', element: withSuspense(<SaBusinesses product="flow" />) },
          { path: 'flow/accounts/:id', element: withSuspense(<SaBusinessDetail />) },
          { path: 'flow/plans', element: withSuspense(<SaGravityPlan key="flow" product="flow" />) },
          { path: 'flow/payments', element: withSuspense(<SaPayments product="flow" />) },
          // Gravity Budget (personal budgets) console.
          { path: 'budget/accounts', element: withSuspense(<SaBusinesses product="budget" />) },
          { path: 'budget/accounts/:id', element: withSuspense(<SaBusinessDetail />) },
          { path: 'budget/plans', element: withSuspense(<SaGravityPlan key="budget" product="budget" />) },
          { path: 'budget/payments', element: withSuspense(<SaPayments product="budget" />) },
          // Theyo Fihaara (fuel sheds) console.
          { path: 'fuel/accounts', element: withSuspense(<SaBusinesses product="fuel" />) },
          { path: 'fuel/accounts/:id', element: withSuspense(<SaBusinessDetail />) },
          { path: 'fuel/plans', element: withSuspense(<SaGravityPlan key="fuel" product="fuel" />) },
          { path: 'fuel/payments', element: withSuspense(<SaPayments product="fuel" />) },
          // OceanX Housekeeping console (its own app and database, managed through its platform API).
          { path: 'housekeeping', element: withSuspense(<HkHome />) },
          { path: 'housekeeping/accounts', element: withSuspense(<HkAccounts />) },
          { path: 'housekeeping/accounts/:id', element: withSuspense(<HkAccount />) },
          { path: 'housekeeping/payments', element: withSuspense(<HkPayments />) },
          { path: 'housekeeping/plan', element: withSuspense(<HkPlan />) },
          { path: 'plans', element: withSuspense(<SaPlans />) },
          { path: 'addons', element: withSuspense(<SaAddons />) },
          { path: 'subscriptions', element: withSuspense(<SaSubscriptions />) },
          { path: 'payments', element: withSuspense(<SaPayments />) },
          { path: 'waiting-payments', element: withSuspense(<SaPaymentsWaiting />) },
          { path: 'mail', element: withSuspense(<SaMail />) },
          { path: 'reviews', element: withSuspense(<SaReviews />) },
          { path: 'users', element: withSuspense(<SaUsers />) },
          { path: 'languages', element: withSuspense(<SaLanguages />) },
          { path: 'settings', element: withSuspense(<SaSettings />) },
          { path: 'activity-logs', element: withSuspense(<SaActivity />) },
          { path: 'security', element: withSuspense(<SaSecurity />) },
          { path: '*', element: <NotFound home="/superadmin/hub" /> },
        ],
      },
    ],
  },
  {
    // Public QR menu: no authentication, no business session.
    path: '/menu/:slug',
    element: withSuspense(<PublicMenu />),
    errorElement: <RouteError />,
  },
  {
    path: '/',
    element: <BusinessRoot />,
    errorElement: <RouteError />,
    children: [
      // On Gravity's or Gravity Flow's own address the plain sign-in and sign-up are that product's.
      { path: 'login', element: <BusinessLogin product={HOST_PRODUCT} /> },
      { path: 'register', element: HOST_PRODUCT === 'fuel' ? <FuelRegister /> : <Register product={HOST_PRODUCT} /> },
      // Gravity (quotation & invoice generator): its own sign-up and sign-in look, same accounts system.
      { path: 'gravity', element: <Navigate to="/gravity/register" replace /> },
      { path: 'gravity/register', element: <Register product="gravity" /> },
      { path: 'gravity/login', element: <BusinessLogin product="gravity" /> },
      // Gravity Flow (income, expenses & profit): its own sign-up and sign-in.
      { path: 'flow', element: <Navigate to="/flow/register" replace /> },
      { path: 'flow/register', element: <Register product="flow" /> },
      { path: 'flow/login', element: <BusinessLogin product="flow" /> },
      // Gravity Budget (personal budgets): its own sign-up and sign-in.
      { path: 'budget', element: <Navigate to="/budget/register" replace /> },
      { path: 'budget/register', element: <Register product="budget" /> },
      { path: 'budget/login', element: <BusinessLogin product="budget" /> },
      // Theyo Fihaara (fuel sheds): its own sign-in, and a request for a shed account (approved in Super Admin).
      { path: 'fuel', element: <Navigate to="/fuel/login" replace /> },
      { path: 'fuel/register', element: <FuelRegister /> },
      { path: 'fuel/login', element: <BusinessLogin product="fuel" /> },
      { path: 'forgot-password', element: <ForgotPassword domain="business" /> },
      { path: 'reset-password', element: <ResetPassword domain="business" /> },
      {
        // Full-screen operational screens (no sidebar shell).
        element: <RequireBusinessAuth bare />,
        children: [
          { path: 'start', element: <StartScreen /> },
          { path: 'pos', element: withSuspense(<Pos />) },
          { path: 'kitchen', element: withSuspense(<Kitchen />) },
          { path: 'print/statement/:id', element: withSuspense(<StatementPrint />) },
          { path: 'print/report/:type', element: withSuspense(<ReportPrint />) },
          { path: 'print/credit-dues', element: withSuspense(<CreditDuesPrint />) },
          { path: 'print/qr-cards', element: withSuspense(<QrCardsPrint />) },
          { path: 'print/due-payment/:id', element: withSuspense(<DuePaymentPrint />) },
          { path: 'print/closing/:id', element: withSuspense(<CashClosingPrint />) },
          { path: 'print/credit-note/:id', element: withSuspense(<CreditNotePrint />) },
          { path: 'print/payroll/:id', element: withSuspense(<PayrollPrint />) },
          { path: 'print/payroll/:id/slip/:lineId', element: withSuspense(<PayslipPrint />) },
          { path: 'print/rota', element: withSuspense(<RotaPrint />) },
          { path: 'print/budget/:month', element: withSuspense(<BudgetReportPrint />) },
          { path: 'print/:kind/:id', element: withSuspense(<PrintPage />) },
        ],
      },
      {
        element: <RequireBusinessAuth />,
        children: [
          { index: true, element: withSuspense(<Dashboard />) },
          { path: 'sales', element: withSuspense(<Sales />) },
          { path: 'closings', element: withSuspense(<CashClosings />) },
          { path: 'products', element: withSuspense(<Products />) },
          { path: 'customers', element: withSuspense(<Customers />) },
          { path: 'credit', element: withSuspense(<Credit />) },
          { path: 'qr-menu', element: withSuspense(<QrMenu />) },
          { path: 'payroll', element: withSuspense(<Payroll />) },
          { path: 'import', element: withSuspense(<ImportPage />) },
          { path: 'payroll/:id', element: withSuspense(<PayrollSheet />) },
          { path: 'rota', element: withSuspense(<Rota />) },
          { path: 'quotations', element: withSuspense(<DocList kind="quotation" />) },
          { path: 'quotations/new', element: withSuspense(<DocEditor key="qn" kind="quotation" />) },
          { path: 'quotations/:id', element: withSuspense(<DocDetail kind="quotation" />) },
          { path: 'quotations/:id/edit', element: withSuspense(<DocEditor key="qe" kind="quotation" />) },
          { path: 'invoices', element: withSuspense(<DocList kind="invoice" />) },
          { path: 'invoices/new', element: withSuspense(<DocEditor key="in" kind="invoice" />) },
          { path: 'invoices/:id', element: withSuspense(<DocDetail kind="invoice" />) },
          { path: 'invoices/:id/edit', element: withSuspense(<DocEditor key="ie" kind="invoice" />) },
          { path: 'inventory', element: withSuspense(<Inventory />) },
          { path: 'purchases', element: withSuspense(<Purchasing />) },
          { path: 'suppliers', element: withSuspense(<Purchasing initialTab="suppliers" />) },
          { path: 'expenses', element: withSuspense(<Expenses />) },
          { path: 'tables', element: withSuspense(<Tables />) },
          { path: 'reports', element: withSuspense(<Reports />) },
          // Gravity Flow: every income and expense, and every month.
          { path: 'transactions', element: withSuspense(<FlowTransactions />) },
          { path: 'months', element: withSuspense(<FlowMonths />) },
          // Gravity Budget: records, goals, the plan (limits and bills) and past months.
          // Theyo Fihaara: the shed's own settings (how it works, prices, tanks or drums, nozzles, extras).
          { path: 'shed-settings', element: withSuspense(<FuelSettings />) },
          { path: 'fuel-till', element: withSuspense(<FuelTill />) },
          { path: 'fuel-tanks', element: withSuspense(<FuelTanks />) },
          { path: 'fuel-customers', element: withSuspense(<FuelCustomers />) },
          { path: 'spending', element: withSuspense(<BudgetSpending />) },
          { path: 'goals', element: withSuspense(<BudgetGoals />) },
          { path: 'loans', element: withSuspense(<BudgetLoans />) },
          { path: 'loans/:id', element: withSuspense(<LoanPerson />) },
          { path: 'plan', element: withSuspense(<BudgetPlan />) },
          { path: 'history', element: withSuspense(<BudgetMonths />) },
          { path: 'karaoke', element: withSuspense(<Karaoke />) },
          { path: 'reservations', element: withSuspense(<Reservations />) },
          { path: 'online-orders', element: withSuspense(<OnlineOrders />) },
          { path: 'users', element: withSuspense(<Users />) },
          { path: 'roles', element: withSuspense(<Roles />) },
          { path: 'settings', element: withSuspense(<Settings />) },
          { path: 'outlets', element: withSuspense(<Outlets />) },
          { path: 'addons', element: withSuspense(<Addons />) },
          { path: 'billing', element: withSuspense(<Billing />) },
          { path: 'stock-check', element: withSuspense(<StockCheck />) },
          { path: 'activity', element: withSuspense(<Activity />) },
          { path: 'account', element: withSuspense(<Account />) },
          { path: '*', element: <NotFound home="/" /> },
        ],
      },
    ],
  },
]);
installPhoneAppZoomLock(router);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <UpdateNotice />
    </>
  );
}
