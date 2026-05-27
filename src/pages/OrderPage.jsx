import { useState } from 'react'
import { Search, Filter, ChevronRight, Clock, Package, AlertCircle, CheckCircle2, XCircle, ArrowRight } from 'lucide-react'

const statusConfig = {
  '待付款': { color: 'bg-yellow-50 text-yellow-700', icon: Clock },
  '待确认': { color: 'bg-blue-50 text-blue-700', icon: AlertCircle },
  '履约中': { color: 'bg-indigo-50 text-indigo-700', icon: Package },
  '待验收': { color: 'bg-purple-50 text-purple-700', icon: CheckCircle2 },
  '已完成': { color: 'bg-green-50 text-green-700', icon: CheckCircle2 },
  '已取消': { color: 'bg-gray-100 text-gray-500', icon: XCircle },
  '修改中': { color: 'bg-orange-50 text-orange-700', icon: AlertCircle },
  '已结算': { color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle2 },
}

const mockOrders = [
  { id: 'YC20260521001', title: '秋季女装商务系列设计', designer: '林小雅', brand: '卓越服饰', type: '定制设计', amount: 25000, status: '履约中', createdAt: '2026-05-15', deadline: '2026-07-15', progress: 60 },
  { id: 'YC20260521002', title: '国潮男装T恤图案设计', designer: '陈墨', brand: '潮牌工作室', type: '设计稿授权', amount: 8000, status: '待验收', createdAt: '2026-05-10', deadline: '2026-06-30', progress: 90 },
  { id: 'YC20260521003', title: '童装春季连衣裙打样', designer: '王芷晴', brand: '童趣品牌', type: '打样订单', amount: 5000, status: '待付款', createdAt: '2026-05-21', deadline: '2026-07-01', progress: 0 },
  { id: 'YC20260521004', title: '运动品牌瑜伽服系列设计', designer: '张远', brand: '动悦品牌', type: '定制设计', amount: 35000, status: '已完成', createdAt: '2026-04-01', deadline: '2026-06-01', progress: 100 },
  { id: 'YC20260521005', title: '3D样衣-冬季羽绒服', designer: '李思雨', brand: '暖冬服饰', type: '3D样衣', amount: 12000, status: '修改中', createdAt: '2026-05-05', deadline: '2026-07-20', progress: 70 },
  { id: 'YC20260521006', title: '内衣品牌春季新品设计', designer: '赵明辉', brand: '柔美内衣', type: '定制设计', amount: 18000, status: '已结算', createdAt: '2026-03-15', deadline: '2026-05-15', progress: 100 },
]

const statusSteps = ['待付款', '待确认', '履约中', '待验收', '已完成', '已结算']

export default function OrderPage() {
  const [filterStatus, setFilterStatus] = useState('全部')
  const [selectedOrder, setSelectedOrder] = useState(null)

  const filtered = mockOrders.filter(o => {
    if (filterStatus !== '全部' && o.status !== filterStatus) return false
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">订单管理</h1>
        <p className="text-gray-500 mt-1">管理所有交易订单，跟踪履约进度</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: '全部订单', value: mockOrders.length, color: 'indigo' },
          { label: '履约中', value: mockOrders.filter(o => o.status === '履约中' || o.status === '修改中').length, color: 'blue' },
          { label: '待处理', value: mockOrders.filter(o => o.status === '待付款' || o.status === '待验收').length, color: 'yellow' },
          { label: '已完成', value: mockOrders.filter(o => o.status === '已完成' || o.status === '已结算').length, color: 'green' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
            <div className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['全部', '待付款', '待确认', '履约中', '待验收', '修改中', '已完成', '已结算'].map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              filterStatus === s ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map(order => {
          const config = statusConfig[order.status]
          const StatusIcon = config.icon
          return (
            <div
              key={order.id}
              onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{order.title}</h3>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${config.color}`}>
                        <StatusIcon size={12} />
                        {order.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>订单号：{order.id}</span>
                      <span>设计师：{order.designer}</span>
                      <span>品牌方：{order.brand}</span>
                      <span>类型：{order.type}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">¥{order.amount.toLocaleString()}</div>
                    <div className="text-xs text-gray-400 mt-1">截止 {order.deadline}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>履约进度</span>
                    <span>{order.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full transition-all"
                      style={{ width: `${order.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {selectedOrder === order.id && (
                <div className="border-t border-gray-100 p-6 bg-gray-50">
                  <h4 className="text-sm font-semibold text-gray-700 mb-4">订单状态流转</h4>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {statusSteps.map((step, i) => {
                      const currentIdx = statusSteps.indexOf(order.status)
                      const isActive = i <= currentIdx
                      const isCurrent = step === order.status
                      return (
                        <div key={step} className="flex items-center gap-2">
                          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                            isCurrent ? 'bg-indigo-600 text-white' :
                            isActive ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {isActive && !isCurrent && <CheckCircle2 size={12} />}
                            {step}
                          </div>
                          {i < statusSteps.length - 1 && <ArrowRight size={14} className="text-gray-300 flex-shrink-0" />}
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-4 flex gap-3">
                    {order.status === '待付款' && <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700">去付款</button>}
                    {order.status === '待验收' && <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">确认验收</button>}
                    {order.status === '履约中' && <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700">查看交付物</button>}
                    {order.status === '修改中' && <button className="bg-orange-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-700">查看修改进度</button>}
                    <button className="border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">联系对方</button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
