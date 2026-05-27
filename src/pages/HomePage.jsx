import { Search, Shield, Zap, Users, TrendingUp, ArrowRight, Star, Clock, CheckCircle } from 'lucide-react'

export default function HomePage({ onNavigate }) {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ij48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCA0LTRzNCAyIDQgNC0yIDQtNCA0LTQtMi00LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              服装设计<br />
              <span className="text-yellow-300">智能交易</span>平台
            </h1>
            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
              连接设计师与品牌方，从需求撮合到支付结算，构建高效、安全、可信的服装设计交易闭环
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('demand')}
                className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold text-lg hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
              >
                <Search size={20} />
                发布需求
              </button>
              <button
                onClick={() => onNavigate('designer')}
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Users size={20} />
                找设计师
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: '设计服务交易',
                desc: '定制设计、版型购买，含N次修改，阶段性放款保障双方权益',
                color: 'indigo',
              },
              {
                icon: Shield,
                title: '设计作品交易',
                desc: '3D样衣、设计稿授权，数字文件即时交付，版权授权自动生成',
                color: 'purple',
              },
              {
                icon: TrendingUp,
                title: '供应链服务交易',
                desc: '打样、生产订单，样品确认后验收，实物交付全程可追踪',
                color: 'pink',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl bg-${item.color}-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`text-${item.color}-600`} size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">交易全链路闭环</h2>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {[
              { label: '需求发布', icon: '📝' },
              { label: '智能匹配', icon: '🎯' },
              { label: '报价沟通', icon: '💬' },
              { label: '合同签署', icon: '📋' },
              { label: '订单支付', icon: '💳' },
              { label: '履约交付', icon: '📦' },
              { label: '验收结算', icon: '✅' },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>
                  <span className="text-sm text-gray-600 mt-2 font-medium">{step.label}</span>
                </div>
                {i < 6 && <ArrowRight className="text-gray-300 hidden md:block" size={20} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">平台保障</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: '担保交易', desc: '资金冻结至验收，保障双方权益' },
              { icon: Star, title: '信用体系', desc: '设计师信用评分，等级权益差异化' },
              { icon: CheckCircle, title: '合同保障', desc: '电子签章存证，法律效力保障' },
              { icon: Clock, title: '纠纷仲裁', desc: '平台介入调解，公正裁决争议' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-indigo-600" size={24} />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">开启服装设计交易新体验</h2>
          <p className="text-indigo-100 mb-8">无论你是设计师还是品牌方，衣创空间让交易更简单、更安全、更高效</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('demand')}
              className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors"
            >
              我是品牌方，发布需求
            </button>
            <button
              onClick={() => onNavigate('designer')}
              className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              我是设计师，入驻平台
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">👗</span>
                <span className="text-lg font-bold text-white">衣创空间</span>
              </div>
              <p className="text-sm">服装设计智能交易平台</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">产品服务</h4>
              <ul className="space-y-2 text-sm">
                <li>设计服务交易</li>
                <li>设计作品交易</li>
                <li>供应链服务</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">平台保障</h4>
              <ul className="space-y-2 text-sm">
                <li>担保交易</li>
                <li>信用体系</li>
                <li>纠纷仲裁</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">关于我们</h4>
              <ul className="space-y-2 text-sm">
                <li>平台介绍</li>
                <li>联系客服</li>
                <li>用户协议</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            © 2026 衣创空间 · 服装设计智能交易平台
          </div>
        </div>
      </footer>
    </div>
  )
}
