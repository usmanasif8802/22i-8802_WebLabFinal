import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardProvider } from './context/DashboardContext'
import DashboardLayout from './components/layout/DashboardLayout'
import Analytics from './pages/Analytics'
import Products from './pages/Products'
import AddProduct from './pages/AddProduct'
import Ecommerce from './pages/Ecommerce'
import Logistics from './pages/Logistics'

export default function App() {
  return (
    <DashboardProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<Navigate to="/analytics" replace />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="products" element={<Products />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/edit/:id" element={<AddProduct />} />
            <Route path="ecommerce" element={<Ecommerce />} />
            <Route path="logistics" element={<Logistics />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DashboardProvider>
  )
}
