import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Tag, ShoppingCart, Archive, Users, FileText } from 'lucide-react';

export default function AdminSidebar() {
  const location = useLocation();

  const menuItems = [
    { name: 'Tổng quan', path: '/admin/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Sản phẩm', path: '/admin/products', icon: <Package size={18} /> },
    { name: 'Danh mục', path: '/admin/categories', icon: <Tag size={18} /> },
    { name: 'Đơn hàng', path: '/admin/orders', icon: <ShoppingCart size={18} /> },
    { name: 'Tồn kho', path: '/admin/inventory', icon: <Archive size={18} /> },
    { name: 'Khách hàng', path: '/admin/users', icon: <Users size={18} /> },
    { name: 'Hóa đơn', path: '/admin/invoices', icon: <FileText size={18} /> },
  ];

  return (
    <aside className="w-64 bg-[#16151b] text-white hidden md:flex flex-col h-full shadow-xl z-20">
      <div className="h-16 flex items-center px-5 border-b border-white/10">
        <Link to="/admin/dashboard" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-[#119c72] text-white font-extrabold text-sm grid place-items-center transition-transform duration-300 group-hover:scale-105">
            NM
          </span>
          <span className="text-[16px] font-extrabold tracking-tight">NMS Admin</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const isActive = location.pathname.includes(item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`admin-press flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                    isActive
                      ? 'bg-[#119c72] text-white shadow-md translate-x-0.5'
                      : 'text-white/65 hover:bg-white/[0.08] hover:text-white hover:translate-x-1'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="bg-white/[0.06] rounded-xl px-3.5 py-2.5 text-xs text-white/60 font-medium">
          NMSuperMarket Admin v2.0
        </div>
      </div>
    </aside>
  );
}
