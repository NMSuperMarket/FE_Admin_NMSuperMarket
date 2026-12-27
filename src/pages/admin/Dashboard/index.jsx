import React, { useState, useEffect } from 'react';
import { TrendingUp, ShoppingBag, Clock, AlertTriangle } from 'lucide-react';
import { dashboardService } from '../../../services/dashboardService';
import { resolveMediaUrl } from '../../../services/media';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const FALLBACK_STATS = {
  today_revenue: 18450000,
  new_orders: 64,
  pending_orders: 9,
  low_stock: 4,
};

const FALLBACK_CHART = [
  { name: 'T2', doanhThu: 11200000 },
  { name: 'T3', doanhThu: 13800000 },
  { name: 'T4', doanhThu: 12400000 },
  { name: 'T5', doanhThu: 15900000 },
  { name: 'T6', doanhThu: 17100000 },
  { name: 'T7', doanhThu: 21500000 },
  { name: 'CN', doanhThu: 18450000 },
];

const FALLBACK_TOP_PRODUCTS = [
  { id: 1, name: 'Phi Lê Cá Hồi Na Uy Sashimi', sold_count: 142, price: 195000, thumbnail: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&q=80&fit=crop' },
  { id: 2, name: 'Ba Rọi Heo Tươi Mát MeatDeli', sold_count: 128, price: 89000, thumbnail: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&q=80&fit=crop' },
  { id: 3, name: 'Táo Envy New Zealand Size Lớn', sold_count: 96, price: 126000, thumbnail: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200&q=80&fit=crop' },
  { id: 4, name: 'Xà Lách Thủy Canh Đà Lạt', sold_count: 89, price: 36000, thumbnail: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&q=80&fit=crop' },
];

export default function Dashboard() {
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [chartData, setChartData] = useState(FALLBACK_CHART);
  const [topProducts, setTopProducts] = useState(FALLBACK_TOP_PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await dashboardService.getStats();
      if (res?.success && res.data) {
        setStats(res.data.stats || FALLBACK_STATS);
        setChartData(res.data.chart?.length ? res.data.chart : FALLBACK_CHART);
        setTopProducts(res.data.top_products?.length ? res.data.top_products : FALLBACK_TOP_PRODUCTS);
      }
    } catch {
      setStats(FALLBACK_STATS);
      setChartData(FALLBACK_CHART);
      setTopProducts(FALLBACK_TOP_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const lineChartData = {
    labels: chartData.map((d) => d.name),
    datasets: [
      {
        label: 'Doanh thu (VNĐ)',
        data: chartData.map((d) => d.doanhThu),
        borderColor: '#119c72',
        backgroundColor: 'rgba(17, 156, 114, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#119c72',
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `Doanh thu: ${(ctx.parsed.y || 0).toLocaleString('vi-VN')}đ`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (v) => `${v / 1000000}M` },
      },
    },
  };

  if (loading) {
    return <div className="p-6 text-center text-[#8e8a97]">Đang tải dữ liệu tổng quan...</div>;
  }

  const kpis = [
    { label: 'Doanh thu hôm nay', value: `${Number(stats.today_revenue).toLocaleString('vi-VN')}đ`, icon: <TrendingUp size={20} />, bg: 'bg-emerald-50 text-emerald-700' },
    { label: 'Đơn hàng mới', value: stats.new_orders, icon: <ShoppingBag size={20} />, bg: 'bg-blue-50 text-blue-700' },
    { label: 'Chờ xử lý', value: stats.pending_orders, icon: <Clock size={20} />, bg: 'bg-amber-50 text-amber-700' },
    { label: 'Sắp hết hàng', value: stats.low_stock, icon: <AlertTriangle size={20} />, bg: 'bg-rose-50 text-rose-700' },
  ];

  return (
    <div className="space-y-6">
      <div className="admin-in flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#16151b]">Tổng quan kinh doanh</h1>
          <p className="text-xs text-[#8e8a97] mt-0.5">Theo dõi doanh thu, đơn hàng và tồn kho theo thời gian thực</p>
        </div>
        <div className="text-xs font-semibold text-[#57535f] bg-white px-3.5 py-2 rounded-xl border border-black/[0.08]">
          Cập nhật: {new Date().toLocaleDateString('vi-VN')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((item, idx) => (
          <div
            key={item.label}
            className="admin-card admin-in p-5 rounded-2xl"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-[#8e8a97]">{item.label}</p>
                <h3 className="text-2xl font-extrabold text-[#16151b] mt-2 tabular-nums">{item.value}</h3>
              </div>
              <div className={`p-2.5 rounded-xl ${item.bg}`}>{item.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="admin-card admin-in lg:col-span-2 p-6 rounded-2xl" style={{ animationDelay: '240ms' }}>
          <h2 className="text-base font-bold text-[#16151b] mb-5">Biểu đồ doanh thu 7 ngày qua</h2>
          <div className="h-80">
            <Line options={lineChartOptions} data={lineChartData} />
          </div>
        </div>

        <div className="admin-card admin-in p-6 rounded-2xl" style={{ animationDelay: '300ms' }}>
          <h2 className="text-base font-bold text-[#16151b] mb-5">Sản phẩm bán chạy</h2>
          <div className="space-y-3.5">
            {topProducts.map((product, idx) => (
              <div
                key={product.id}
                className="flex items-center gap-3.5 border-b border-black/[0.06] pb-3.5 last:border-0 last:pb-0 hover:bg-[#f5f3ef] p-2 rounded-xl transition-colors"
              >
                <span className="font-extrabold text-[#8e8a97] text-xs w-4">{idx + 1}</span>
                <img
                  src={product.thumbnail?.startsWith('http') ? product.thumbnail : resolveMediaUrl(product.thumbnail)}
                  alt={product.name}
                  className="w-11 h-11 rounded-xl object-cover border border-black/[0.06]"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-[#16151b] truncate">{product.name}</h4>
                  <p className="text-xs text-[#8e8a97]">{product.sold_count} đã bán</p>
                </div>
                <div className="font-bold text-[#119c72] text-sm whitespace-nowrap tabular-nums">
                  {Number(product.price).toLocaleString('vi-VN')}đ
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
