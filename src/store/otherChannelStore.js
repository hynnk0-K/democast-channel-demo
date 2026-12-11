import { create } from "zustand";

const useOtherChannelStore = create(set => ({
  selectedChannel: null,
  setSelectedChannel: data => set({ selectedChannel: data }),
}));

export default useOtherChannelStore;
