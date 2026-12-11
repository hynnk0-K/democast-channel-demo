import { useState } from "react";

const useApiLoading = (api, setLoading) => {
  setLoading(true);
  const res = api();

  setLoading(false);

  return { res };
};

export default useApiLoading;
