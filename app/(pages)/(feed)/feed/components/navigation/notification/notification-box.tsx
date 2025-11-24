import React from "react";

type Props = {
  userAvatarUrl: string;
  notificationText: string | React.ReactNode;
  time: string;
};

export default function NotificationBox({
  userAvatarUrl,
  notificationText,
  time,
}: Props) {
  return (
    <div className="_notification_box">
      <div className="_notification_image">
        <img src={userAvatarUrl} alt="Image" className="_notify_img" />
      </div>
      <div className="_notification_txt">
        <p className="_notification_para">{notificationText}</p>
        <div className="_nitification_time">
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
}
