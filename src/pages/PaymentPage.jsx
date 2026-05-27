import { useState } from 'react'
import { CreditCard, Building2, Wallet, Receipt, TrendingUp, ArrowUpRight, ArrowDownRight, Download, Eye } from 'lucide-react'

const mockTransactions = [
  { id: 'TXN001', orderId: 'YC20260521001', type: '收入', desc: '秋季女装商务系列设计-阶段性放款', amount: 12500, channel: '微信支付', status: '已到账', time: '2026-05-20 14:30' },
  { id: 'TXN002', orderId: 'YC20260521002', type: '冻结', desc: '国潮男装T恤图案设计-担保冻结', amount: 8000, channel: '支付宝', status: '冻结中', time: '2026-05-10 10:15' },
  { id: 'TXN003', orderId: 'YC20260521004', type: '收入', desc: '运动品牌瑜伽服系列设计-结算到账', amount: 32200, channel: '对公转账', status: '已到账', time: '2026-05-18 09:00' },
  { id: 'TXN004', orderId: 'YC20260521006', type: '佣金', desc: '内衣品牌春季新品设计-平台佣金', amount: 1440, channel: '系统扣除', status: '已扣除', time: '2026-05-16 16:00' },
  { id: 'TXN005', orderId: 'YC20260521003', type: '支出', desc: '童装春季连衣裙打样-付款', amount: 5000, channel: '微信支付', status: '待付款', time: '2026-05-21 11:00' },
]

export default function PaymentPage() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">支付结算</h1>
        <p className="text-gray-500 mt-1">管理支付、结算、发票与财务对账</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: '账户余额', value: '¥86,760', icon: Wallet, color: 'indigo', change: '+12.5%' },
          { label: '冻结金额', value: '¥8,000', icon: CreditCard, color: 'yellow', change: '' },
          { label: '累计收入', value: '¥256,800', icon: TrendingUp, color: 'green', change: '+28.3%' },
          { label: '累计佣金', value: '¥20,544', icon: Receipt, color: 'pink', change: '' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <div className={`w-8 h-8 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}>
                <stat.icon size={16} className={`text-${stat.color}-600`} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            {stat.change && (
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight size={12} className="text-green-500" />
                <span className="text-xs text-green-500">{stat.change}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200 pb-2">
        {[
          { key: 'overview', label: '交易流水' },
          { key: 'settlement', label: '结算管理' },
          { key: 'invoice', label: '发票管理' },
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

      {activeTab === 'overview' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">最近交易</h3>
            <button className="text-sm text-indigo-600 flex items-center gap-1 hover:text-indigo-700">
              <Download size={14} />
              导出
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">交易号</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">类型</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">描述</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">金额</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">渠道</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">状态</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-6 py-3">时间</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map(txn => (
                  <tr key={txn.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-mono text-gray-600">{txn.id}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        txn.type === '收入' ? 'bg-green-50 text-green-700' :
                        txn.type === '冻结' ? 'bg-yellow-50 text-yellow-700' :
                        txn.type === '佣金' ? 'bg-pink-50 text-pink-700' :
                        'bg-blue-50 text-blue-700'
                      }`}>
                        {txn.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate">{txn.desc}</td>
                    <td className={`px-6 py-4 text-sm font-semibold ${
                      txn.type === '收入' ? 'text-green-600' :
                      txn.type === '冻结' ? 'text-yellow-600' :
                      'text-gray-900'
                    }`}>
                      {txn.type === '收入' ? '+' : txn.type === '冻结' ? '🔒' : '-'}¥{txn.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{txn.channel}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        txn.status === '已到账' ? 'bg-green-50 text-green-700' :
                        txn.status === '冻结中' ? 'bg-yellow-50 text-yellow-700' :
                        txn.status === '待付款' ? 'bg-blue-50 text-blue-700' :
                        'bg-gray-50 text-gray-600'
                      }`}>
                        {txn.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{txn.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settlement' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">结算规则</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { type: '设计服务交易', rate: '8%', desc: '定制设计/版型购买', color: 'indigo' },
              { type: '设计作品交易', rate: '10%', desc: '数字作品/授权', color: 'purple' },
              { type: '供应链服务交易', rate: '5%', desc: '打样/生产订单', color: 'pink' },
            ].map((rule, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-5">
                <div className={`text-3xl font-bold text-${rule.color}-600 mb-2`}>{rule.rate}</div>
                <div className="font-semibold text-gray-900 mb-1">{rule.type}</div>
                <div className="text-sm text-gray-500">{rule.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-700 mb-3">分账流程</h4>
            <div className="flex items-center gap-4 text-sm">
              <div className="bg-white px-4 py-2 rounded-lg border border-gray-200">品牌方付款</div>
              <ArrowUpRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg border border-gray-200">平台担保冻结</div>
              <ArrowUpRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg border border-gray-200">验收确认</div>
              <ArrowUpRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg border border-indigo-200 text-indigo-600">佣金扣除+设计师到账</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'invoice' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">发票管理</h3>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700">申请开票</button>
          </div>
          <div className="text-center py-12 text-gray-400">
            <Receipt size={48} className="mx-auto mb-4 opacity-30" />
            <p>暂无发票记录</p>
            <p className="text-sm mt-1">完成交易后可申请开具发票</p>
          </div>
        </div>
      )}
    </div>
  )
}
