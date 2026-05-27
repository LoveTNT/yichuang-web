import { useState } from 'react'
import { BarChart3, Users, ShoppingBag, TrendingUp, AlertTriangle, Eye, Ban, CheckCircle2, Search, Download } from 'lucide-react'

const mockStats = {
  gmv: 256800,
  orders: 128,
  conversion: 18.5,
  avgPrice: 2006,
  designers: 456,
  brands: 234,
  disputes: 3,
  refundRate: 2.1,
}

const mockDisputes = [
  { id: 'DSP001', orderId: 'YC20260521005', title: '3D样衣-冬季羽绒服', designer: '李思雨', brand: '暖冬服饰', reason: '交付物与约定不符', status: '处理中', time: '2026-05-19' },
  { id: 'DSP002', orderId: 'YC20260521007', title: '春季衬衫设计', designer: '周晓', brand: '优品服饰', reason: '延期交付', status: '调解中', time: '2026-05-17' },
  { id: 'DSP003', orderId: 'YC20260521008', title: '运动套装设计', designer: '刘洋', brand: '活力品牌', reason: '设计质量争议', status: '已裁决', time: '2026-05-12' },
]

const funnelData = [
  { stage: '需求浏览', value: 100, count: 5000 },
  { stage: '报价沟通', value: 60, count: 3000 },
  { stage: '合同签署', value: 30, count: 1500 },
  { stage: '订单支付', value: 25, count: 1250 },
  { stage: '履约完成', value: 20, count: 1000 },
  { stage: '验收通过', value: 18, count: 900 },
  { stage: '复购下单', value: 5, count: 250 },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">运营后台</h1>
        <p className="text-gray-500 mt-1">平台数据监控、争议仲裁与系统管理</p>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200 pb-2">
        {[
          { key: 'dashboard', label: '数据看板' },
          { key: 'dispute', label: '争议仲裁' },
          { key: 'credit', label: '信用管理' },
          { key: 'config', label: '系统配置' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.key ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'dashboard' && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'GMV总额', value: `¥${mockStats.gmv.toLocaleString()}`, icon: TrendingUp, color: 'indigo' },
              { label: '订单总量', value: mockStats.orders, icon: ShoppingBag, color: 'blue' },
              { label: '转化率', value: `${mockStats.conversion}%`, icon: BarChart3, color: 'green' },
              { label: '客单价', value: `¥${mockStats.avgPrice}`, icon: Users, color: 'purple' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">{stat.label}</span>
                  <div className={`w-8 h-8 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}>
                    <stat.icon size={16} className={`text-${stat.color}-600`} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4">交易漏斗</h3>
              <div className="space-y-3">
                {funnelData.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm text-gray-500 w-20 shrink-0">{item.stage}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-6 rounded-full flex items-center justify-end pr-2 transition-all"
                        style={{ width: `${item.value}%` }}
                      >
                        <span className="text-xs text-white font-medium">{item.value}%</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-400 w-16 text-right">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4">平台概况</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '注册设计师', value: mockStats.designers, color: 'indigo' },
                  { label: '注册品牌方', value: mockStats.brands, color: 'purple' },
                  { label: '争议案件', value: mockStats.disputes, color: 'yellow' },
                  { label: '退款率', value: `${mockStats.refundRate}%`, color: 'green' },
                ].map((item, i) => (
                  <div key={i} className={`bg-${item.color}-50 rounded-xl p-4`}>
                    <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                    <div className={`text-2xl font-bold text-${item.color}-600`}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'dispute' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">争议列表</h3>
            <span className="text-sm text-gray-400">共 {mockDisputes.length} 件</span>
          </div>
          <div className="divide-y divide-gray-50">
            {mockDisputes.map(d => (
              <div key={d.id} className="p-6 hover:bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle size={16} className="text-yellow-500" />
                      <span className="font-semibold text-gray-900">{d.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        d.status === '处理中' ? 'bg-yellow-50 text-yellow-700' :
                        d.status === '调解中' ? 'bg-blue-50 text-blue-700' :
                        'bg-green-50 text-green-700'
                      }`}>
                        {d.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      争议号：{d.id} | 设计师：{d.designer} | 品牌方：{d.brand} | 原因：{d.reason}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-sm border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 flex items-center gap-1">
                      <Eye size={14} />
                      详情
                    </button>
                    {d.status !== '已裁决' && (
                      <button className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700">
                        介入处理
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'credit' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">信用等级配置</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { level: '钻石', range: '90-100', color: 'blue', perks: '优先推荐、佣金减免2%、专属客服' },
              { level: '金牌', range: '80-89', color: 'yellow', perks: '优先推荐、佣金9折' },
              { level: '银牌', range: '70-79', color: 'gray', perks: '正常展示' },
              { level: '铜牌', range: '60-69', color: 'orange', perks: '降权展示' },
              { level: '预警', range: '<60', color: 'red', perks: '限制接单、限期整改' },
            ].map((item, i) => (
              <div key={i} className={`border rounded-xl p-4 ${item.color === 'red' ? 'border-red-200 bg-red-50' : 'border-gray-100'}`}>
                <div className={`text-lg font-bold ${item.color === 'red' ? 'text-red-600' : item.color === 'blue' ? 'text-blue-600' : item.color === 'yellow' ? 'text-yellow-600' : item.color === 'orange' ? 'text-orange-600' : 'text-gray-600'}`}>
                  {item.level}
                </div>
                <div className="text-sm text-gray-500 mt-1">{item.range}分</div>
                <div className="text-xs text-gray-400 mt-2">{item.perks}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'config' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">系统配置</h3>
          <div className="space-y-6">
            {[
              { label: '付款超时时间', value: '30分钟', desc: '下单后未付款自动取消' },
              { label: '确认超时时间', value: '7天', desc: '交付后未确认自动验收' },
              { label: '售后保障期', value: '7天', desc: '验收后可发起售后' },
              { label: '提现到账时间', value: 'T+1', desc: '申请提现后到账时间' },
              { label: '单笔提现上限', value: '5万元', desc: '设计师单笔提现上限' },
              { label: '日提现次数', value: '3次', desc: '设计师每日提现次数上限' },
            ].map((config, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50">
                <div>
                  <div className="font-medium text-gray-900">{config.label}</div>
                  <div className="text-sm text-gray-400">{config.desc}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-indigo-600">{config.value}</span>
                  <button className="text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 px-2 py-1 rounded">修改</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
