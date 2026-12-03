"use client";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
export default function AINotificationBell() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const fetchCount = async () => {
      const res = await fetch("/api/ai/suggestions/unread-count");
      const data = await res.json();
      setCount(data.count);
    };
    fetchCount();
    const interval = setInterval(fetchCount, 60000);
    return () => clearInterval(interval);
  }, []);
  if (count === 0) return <Bell className="text-gray-400 hover:text-blue-600" size={20} />;
  return (
    <button className="relative">
      <Bell className="text-red-600" size={20} />
      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
        {count}
      </span>
    </button>
  );
}
