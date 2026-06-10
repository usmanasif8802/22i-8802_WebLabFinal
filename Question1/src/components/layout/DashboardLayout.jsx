import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#f4f7fb]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="page-content mx-auto w-full max-w-[1320px] px-4 py-6 sm:px-6 sm:py-7">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
