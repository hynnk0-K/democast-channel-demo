import { useSession } from "next-auth/react";

export function useSessionUpdater() {
  const { data: session, update } = useSession();

  const updateChannelList = newChannelList => {
    if (!session) return;
    update({
      user: {
        ...session.user,
        channelList: newChannelList
      }
    });
  };

  const updateUserProfile = ({ userId, displayName, imagePath }) => {
    if (!session) return;
    update({
      user: {
        ...session.user,
        userId: userId ?? session.user.userId,
        displayName: displayName ?? session.user.displayName,
        imagePath: imagePath ?? session.user.imagePath
      }
    });
  };
  const updateFirstLogin = () => {
    if (!session) return;
    update({
      user: {
        ...session.user,
        firstLogin: false ?? session.user.firstLogin
      }
    });
  };

  const updateChannelNameAndImage = (channelId, name, channelImage) => {
    if (!session || !session.user.channelList) return;

    const newChannelList = session.user.channelList.map(channel =>
      channel.channelId === channelId
        ? {
            ...channel,
            name: name ?? channel.name,
            channelImage: channelImage ?? channel.channelImage
          }
        : channel
    );

    update({
      user: {
        ...session.user,
        channelList: newChannelList
      }
    });
  };

  return { updateChannelList, updateChannelNameAndImage, updateUserProfile, updateFirstLogin };
}
