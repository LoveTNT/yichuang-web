import { useState } from 'react'
import { Search, Star, Award, CheckCircle, MapPin, Briefcase } from 'lucide-react'

const mockDesigners = [
  { id: 1, name: '林小雅', avatar: '🧑‍🎨', title: '资深女装设计师', company: '某知名女装品牌前设计总监', categories: ['女装', '商务', '优雅'], credit: 95, level: '钻石', orders: 128, rating: 4.9, rate: '¥8,000-25,000/系列' },
  { id: 2, name: '陈墨', avatar: '👨‍🎨', title: '国潮风格设计师', company: '独立设计师工作室', categories: ['男装', '国潮', '街头'], credit: 88, level: '金牌', orders: 86, rating: 4.8, rate: '¥3,000-12,000/款' },
  { id: 3, name: '王芷晴', avatar: '👩‍🎨', title: '童装设计专家', company: '10年童装设计经验', categories: ['童装', '可爱', '清新'], credit: 82, level: '金牌', orders: 64, rating: 4.7, rate: '¥2,000-8,000/款' },
  { id: 4, name: '张远', avatar: '🧑‍🎨', title: '运动功能服装设计师', company: '运动品牌前主设计师', categories: ['运动', '户外', '简约'], credit: 91, level: '钻石', orders: 102, rating: 4.9, rate: '¥10,000-35,000/系列' },
  { id: 5, name: '李思雨', avatar: '👩‍🎨', title: '3D数字服装设计师', company: '数字时尚工作室', categories: ['女装', '3D样衣', '数字时尚'], credit: 78, level: '银牌', orders: 45, rating: 4.6, rate: '¥5,000-15,000/款' },
  { id: 6, name: '赵明辉', avatar: '👨‍🎨', title: '供应链设计顾问', company: '服装供应链管理专家', categories: ['打样', '生产', '供应链'], credit: 85, level: '金牌', orders: 73, rating: 4.8, rate: '¥3,000-20,000/订单' },
]

const levelColors = {
  '钻石': 'bg-blue-50 text-blue-700 border-blue-200',
  '金牌': 'bg-yellow-50 text-yellow-700 border-yellow-200',
  '银牌': 'bg-gray-50 text-gray-600 border-gray-200',
  '铜牌': 'bg-orange-50 text-orange-600 border-orange-200',
}

export default function DesignerPage() {
  const [searchText, setSearchText] = useState('')
  const [filterLevel, setFilterLevel] = useState('全部')

  const filtered = mockDesigners.filter(d => {
    if (filterLevel !== '全部' && d.level !== filterLevel) return false
    if (searchText && !d.name.includes(searchText) && !d.title.includes(searchText)) return false
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">设计师</h1>
          <p className="text-gray-500 mt-1">找到最适合你项目的设计师</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索设计师姓名、专长..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            {['全部', '钻石', '金牌', '银牌'].map(l => (
              <button
                key={l}
                onClick={() => setFilterLevel(l)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  filterLevel === l ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(designer => (
          <div key={designer.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-3xl">
                {designer.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900">{designer.name}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${levelColors[designer.level]}`}>
                    {designer.level}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{designer.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{designer.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {designer.categories.map(c => (
                <span key={c} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-xs">{c}</span>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 py-3 border-y border-gray-50">
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{designer.orders}</div>
                <div className="text-xs text-gray-400">成交订单</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900 flex items-center justify-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {designer.rating}
                </div>
                <div className="text-xs text-gray-400">评分</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-gray-900">{designer.credit}</div>
                <div className="text-xs text-gray-400">信用分</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{designer.rate}</span>
              <button className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors">
                邀请报价
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
