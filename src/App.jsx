import { useState } from 'react'
import HomePage from './pages/HomePage'
import DemandPage from './pages/DemandPage'
import DesignerPage from './pages/DesignerPage'
import OrderPage from './pages/OrderPage'
import PaymentPage from './pages/PaymentPage'
import AdminPage from './pages/AdminPage'

const pages = {
  home: HomePage,
  demand: DemandPage,
  designer: DesignerPage,
  order: OrderPage,
  payment: PaymentPage,
  admin: AdminPage,
}

export default function App() {
  const [page, setPage] = useState('home')

  const PageComponent = pages[page] || HomePage

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setPage('home')}
              >
                <span className="text-2xl">👗</span>
                <span className="text-xl font-bold text-indigo-600">衣创空间</span>
              </div>
              <div className="hidden md:flex items-center gap-1">
                {[
                  { key: 'home', label: '首页' },
                  { key: 'demand', label: '需求大厅' },
                  { key: 'designer', label: '设计师' },
                  { key: 'order', label: '订单管理' },
                  { key: 'payment', label: '支付结算' },
                  { key: 'admin', label: '运营后台' },
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => setPage(item.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      page === item.key
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2">登录</button>
              <button className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                免费注册
              </button>
            </div>
          </div>
        </div>
        <div className="md:hidden border-t border-gray-100 px-2 py-1 flex gap-1 overflow-x-auto">
          {[
            { key: 'home', label: '首页' },
            { key: 'demand', label: '需求' },
            { key: 'designer', label: '设计师' },
            { key: 'order', label: '订单' },
            { key: 'payment', label: '结算' },
            { key: 'admin', label: '后台' },
          ].map(item => (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap ${
                page === item.key
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
      <PageComponent onNavigate={setPage} />
    </div>
  )
}
