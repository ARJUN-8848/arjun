// Applies the original inline style text unchanged (keeps !important).
export const css = (text) => (el) => el?.setAttribute('style', text)
