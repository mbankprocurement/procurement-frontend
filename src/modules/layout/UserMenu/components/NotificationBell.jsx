import { Bell } from "@/assets/icons";
import { CountBadge } from "@/modules/common/components";
import { useNotification } from "@/modules/notifications/hooks/useNotifications";

export function NotificationBell() {
  const { personalCount } = useNotification();
  return (
    <div className="flex items-center gap-1">
      <Bell className="h-4 w-4" />
      <div className="flex gap-1">
        <span>Мэдэгдэл</span>
        <span>
          <CountBadge count={personalCount} />
        </span>
      </div>
    </div>
  );
}
