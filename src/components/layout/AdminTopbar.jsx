import React, { useState } from 'react';
import { Bell, Search, Menu, LogOut } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import client from '../../api/client';

export default function AdminTopbar() {
  const { user, logout } = useAuthStore();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = async () => {
    try {
      await client.post('/logout');
    } catch {
      // ignore
    }
    logout();
    window.location.href = '/login';
  };

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-black/[0.07] flex items-center justify-between px-6 z-10">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-[#666270] hover:text-[#119c72]">
          <Menu size={22} />
        </button>
        <div className="relative hidden sm:block">
          <input
            type="text"
            placeholder="Tìm đơn hàng, sản phẩm..."
            className="pl-9 pr-14 py-2 border border-black/[0.1] rounded-xl bg-[#f5f3ef] focus:outline-none focus:ring-2 focus:ring-[#119c72]/30 focus:bg-white w-72 transition-all text-sm"
          />
          <Search className="absolute left-3 top-2.5 text-[#8e8a97]" size={16} />
          <kbd className="absolute right-2.5 top-2 px-1.5 py-0.5 rounded bg-white border border-black/[0.1] text-[10px] font-bold text-[#8e8a97]">
            Ctrl K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="admin-press relative text-[#666270] hover:text-[#16151b] p-2 rounded-xl hover:bg-[#f5f3ef]">
          <Bell size={19} />
          <span className="absolute top-1.5 right-1.5 bg-[#d93a55] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            3
          </span>
        </button>

        <div className="relative border-l border-black/[0.08] pl-5">
          <div
            className="admin-press flex items-center gap-2.5 cursor-pointer group"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {user?.avatar ? (
              <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#119c72] flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0) || 'A'}
              </div>
            )}
            <div className="hidden md:block text-sm leading-tight">
              <p className="font-bold text-[#16151b]">{user?.name || 'Admin'}</p>
              <p className="text-[#8e8a97] text-[11px]">Quản trị viên</p>
            </div>
          </div>

          {showDropdown && (
            <div className="admin-in absolute right-0 mt-3 w-44 bg-white rounded-2xl shadow-xl border border-black/[0.08] py-1.5 z-50">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-semibold"
              >
                <LogOut size={15} />
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
