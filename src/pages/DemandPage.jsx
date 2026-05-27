import { useState } from 'react'
import { Search, Filter, MapPin, Clock, DollarSign, Star, ChevronDown, X, Send } from 'lucide-react'

const mockDemands = [
  { id: 1, title: '秋季女装商务系列设计', category: '女装', style: ['商务', '优雅'], budget: '15,000-30,000', deadline: '2026-07-15', type: '定制设计', status: '招募中', quotes: 8, views: 234 },
  { id: 2, title: '国潮男装T恤图案设计', category: '男装', style: ['国潮', '街头'], budget: '5,000-10,000', deadline: '2026-06-30', type: '设计稿授权', status: '招募中', quotes: 12, views: 456 },
  { id: 3, title: '童装春季连衣裙打样', category: '童装', style: ['可爱', '清新'], budget: '3,000-8,000', deadline: '2026-07-01', type: '打样订单', status: '招募中', quotes: 5, views: 178 },
  { id: 4, title: '运动品牌瑜伽服系列设计', category: '运动', style: ['运动', '简约'], budget: '20,000-50,000', deadline: '2026-08-01', type: '定制设计', status: '进行中', quotes: 15, views: 612 },
  { id: 5, title: '3D样衣-冬季羽绒服', category: '女装', style: ['时尚', '保暖'], budget: '8,000-15,000', deadline: '2026-07-20', type: '3D样衣', status: '招募中', quotes: 6, views: 289 },
  { id: 6, title: '内衣品牌春季新品设计', category: '内衣', style: ['简约', '舒适'], budget: '10,000-25,000', deadline: '2026-07-10', type: '定制设计', status: '招募中', quotes: 9, views: 345 },
]

const categories = ['全部', '女装', '男装', '童装', '运动', '内衣']
const tradeTypes = ['全部', '定制设计', '版型购买', '3D样衣', '设计稿授权', '打样订单', '生产订单']

export default function DemandPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [selectedType, setSelectedType] = useState('全部')
  const [searchText, setSearchText] = useState('')
  const [showPublish, setShowPublish] = useState(false)

  const filtered = mockDemands.filter(d => {
    if (selectedCategory !== '全部' && d.category !== selectedCategory) return false
    if (selectedType !== '全部' && d.type !== selectedType) return false
    if (searchText && !d.title.includes(searchText)) return false
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">需求大厅</h1>
          <p className="text-gray-500 mt-1">浏览品牌方发布的设计需求，精准匹配你的能力</p>
        </div>
        <button
          onClick={() => setShowPublish(true)}
          className="mt-4 md:mt-0 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Send size={18} />
          发布需求
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索需求标题、关键词..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-sm text-gray-500 py-1">品类：</span>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === c ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-gray-500 py-1">类型：</span>
          {tradeTypes.map(t => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedType === t ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(demand => (
          <div key={demand.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                demand.status === '招募中' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
              }`}>
                {demand.status}
              </span>
              <span className="text-xs text-gray-400">{demand.views} 浏览</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{demand.title}</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {demand.style.map(s => (
                <span key={s} className="px-2 py-0.5 bg-gray-50 text-gray-600 rounded text-xs">{s}</span>
              ))}
              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs">{demand.type}</span>
            </div>
            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <DollarSign size={14} />
                <span>预算：¥{demand.budget}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>截止：{demand.deadline}</span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
              <span className="text-sm text-gray-400">{demand.quotes} 人报价</span>
              <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">立即报价 →</button>
            </div>
          </div>
        ))}
      </div>

      {showPublish && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">发布需求</h2>
              <button onClick={() => setShowPublish(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">需求标题</label>
                <input type="text" placeholder="简明描述你的设计需求" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">设计品类</label>
                  <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>女装</option><option>男装</option><option>童装</option><option>运动</option><option>内衣</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">交易类型</label>
                  <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>定制设计</option><option>版型购买</option><option>3D样衣</option><option>设计稿授权</option><option>打样订单</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">预算范围</label>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="最低预算" className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <input type="number" placeholder="最高预算" className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">期望交付日期</label>
                <input type="date" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">设计要求</label>
                <textarea rows={4} placeholder="详细描述设计需求、参考风格、特殊要求等" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="public" className="rounded" defaultChecked />
                <label htmlFor="public" className="text-sm text-gray-600">公开需求（所有设计师可见）</label>
              </div>
              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
                提交需求
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
