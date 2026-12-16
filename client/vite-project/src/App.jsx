
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Packages from "./pages/Packages";
import Destinations from "./pages/Destinations";
import Contact from "./pages/Contact";

import MainLayout from "./layouts/MainLayout";

import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ProtectedAdminRoute from "./admin/components/ProtectedAdminRoute";
import AdminPackages from "./admin/pages/AdminPackages";
import AdminInquiries from "./admin/pages/AdminInquiries";
import AdminSettings from "./admin/pages/AdminSettings";
import AdminDestinations from "./admin/pages/AdminDestinations";
import AdminServices from "./admin/pages/AdminServices";
import ServiceDetails from "./pages/ServiceDetails";
import DestinationDetails from "./pages/DestinationDetails";
import AdminBookings from "./admin/pages/AdminBookings";
import PackageDetails from "./pages/PackageDetails";
import BookingForm from "./pages/BookingForm";
import CheckBookingStatus from "./pages/CheckBookingStatus";
import CustomerActivity from "./pages/CustomerActivity";
import LegalPlaceholder from "./pages/LegalPlaceholder";
function App() {
  return (
    <Routes>
      {/* Public Website Routes */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/about"
        element={
          <MainLayout>
            <About />
          </MainLayout>
        }
      />

      <Route
        path="/packages"
        element={
          <MainLayout>
            <Packages />
          </MainLayout>
        }
      />
<Route
  path="/packages/:id"
  element={
    <MainLayout>
      <PackageDetails />
    </MainLayout>
  }
/>
<Route
  path="/packages/:id/book"
  element={
    <MainLayout>
      <BookingForm />
    </MainLayout>
  }
/>
<Route
  path="/check-booking"
  element={
    <MainLayout>
      <CheckBookingStatus />
    </MainLayout>
  }
/>
<Route
  path="/my-activity"
  element={
    <MainLayout>
      <CustomerActivity />
    </MainLayout>
  }
/>
      <Route
        path="/services"
        element={
          <MainLayout>
            <Services />
          </MainLayout>
        }
      />
      <Route
        path="/destinations"
        element={
          <MainLayout>
            <Destinations />
          </MainLayout>
        }
      />
      <Route
  path="/services/:id"
  element={
    <MainLayout>
      <ServiceDetails />
    </MainLayout>
  }
/>
<Route
  path="/destinations/:id"
  element={
    <MainLayout>
      <DestinationDetails />
    </MainLayout>
  }
/>

      <Route
        path="/contact"
        element={
          <MainLayout>
            <Contact />
          </MainLayout>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <MainLayout>
            <LegalPlaceholder />
          </MainLayout>
        }
      />
      <Route
        path="/terms-and-conditions"
        element={
          <MainLayout>
            <LegalPlaceholder />
          </MainLayout>
        }
      />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/packages" element={<AdminPackages />} />
        <Route path="/admin/inquiries" element={<AdminInquiries />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/destinations" element={<AdminDestinations />} />
        <Route path="/admin/services" element={<AdminServices />} />
      <Route
  path="/admin/bookings"
  element={<AdminBookings />}
/>
      </Route>
    </Routes>
  );
}

export default App;
