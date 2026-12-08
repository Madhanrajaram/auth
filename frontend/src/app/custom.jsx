let state;
export const useSS = (initialValue) => {
  if (state === undefined) {
    state = initialValue;
  }

  const setState = (value) => {
    state = typeof value === "function" ? value(state) : value;

    render();
  };

  return [state, setState];
};
