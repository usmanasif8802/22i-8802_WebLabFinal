import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  Package,
  PlusCircle,
  ShoppingCart,
  Truck,
  Settings,
  User,
} from 'lucide-react'

const navItems = [
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/products', icon: Package, label: 'Products' },
  { to: '/products/add', icon: PlusCircle, label: 'Add Product' },
  { to: '/ecommerce', icon: ShoppingCart, label: 'E-commerce' },
  { to: '/logistics', icon: Truck, label: 'Logistics' },
]

export default function Sidebar() {
  return (
    <aside className="flex h-full w-[var(--sidebar-width)] shrink-0 flex-col items-center border-r border-[#e8ecf3] bg-white py-5">
      <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl bg-[#465fff] text-base font-bold text-white">
        E
      </div>
      <nav className="flex flex-1 flex-col items-center gap-1.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/products'}
            title={label}
            className={({ isActive }) =>
              `group relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                isActive
                  ? 'bg-[#465fff] text-white'
                  : 'text-[#98a2b3] hover:bg-[#f4f7fb] hover:text-[#465fff]'
              }`
            }
          >
            <Icon size={20} strokeWidth={1.75} />
          </NavLink>
        ))}
      </nav>
      <div className="flex flex-col items-center gap-1.5 border-t border-[#e8ecf3] pt-4">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#98a2b3] transition-colors hover:bg-[#f4f7fb] hover:text-[#465fff]"
        >
          <Settings size={20} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#98a2b3] transition-colors hover:bg-[#f4f7fb] hover:text-[#465fff]"
        >
          <User size={20} strokeWidth={1.75} />
        </button>
      </div>
    </aside>
  )
}
