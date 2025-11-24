import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import React from "react";
import NotificationBox from "./notification-box";
import NotificationIcon from "./notification-icon";

type Notification = {
  userAvatarUrl: string;
  notificationText: string | React.ReactNode;
  time: string;
};

const mockNotifications: Notification[] = [
  {
    userAvatarUrl: "/assets/images/profile-1.png",
    notificationText: (
      <>
        <span className="_notify_txt_link">Steve Jobs</span>
        posted a link in your timeline.
      </>
    ),
    time: "42 miniutes ago",
  },
  {
    userAvatarUrl: "/assets/images/friend-req.png",
    notificationText: (
      <>
        An admin changed the name of the group
        <span className="_notify_txt_link">Freelacer usa</span>
        to
        <span className="_notify_txt_link">Freelacer usa</span>
      </>
    ),
    time: "42 miniutes ago",
  },
];

// Generate 18 notifications
const allNotifications = Array.from(
  { length: 9 },
  (_) => mockNotifications
).flat();

export default function NotificationDropdown() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <NotificationIcon unreadCount={6} />
      </PopoverTrigger>
      <PopoverContent className="_notification_dropdown" side="bottom">
        <div className="_notifications_content">
          <h4 className="_notifications_content_title">Notifications</h4>
          <div className="_notification_box_right">
            <button type="button" className="_notification_box_right_link">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="4"
                height="17"
                fill="none"
                viewBox="0 0 4 17"
              >
                <circle cx="2" cy="2" r="2" fill="#C4C4C4"></circle>
                <circle cx="2" cy="8" r="2" fill="#C4C4C4"></circle>
                <circle cx="2" cy="15" r="2" fill="#C4C4C4"></circle>
              </svg>
            </button>
            <div className="_notifications_drop_right">
              <ul className="_notification_list">
                <li className="_notification_item">
                  <span className="_notification_link">Mark as all read</span>
                </li>
                <li className="_notification_item">
                  <span className="_notification_link">
                    Notifications seetings
                  </span>
                </li>
                <li className="_notification_item">
                  <span className="_notification_link">Open Notifications</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="_notifications_drop_box">
          <div className="_notifications_drop_btn_grp">
            <button className="_notifications_btn_link">All</button>
            <button className="_notifications_btn_link1">Unread</button>
          </div>
          <div className="_notifications_all">
            {allNotifications.map((notif, idx) => (
              <NotificationBox key={`notif-${idx}`} {...notif} />
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
