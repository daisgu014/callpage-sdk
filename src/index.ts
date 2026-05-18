import { init, destroy, open, close } from "./sdk";

const CallPageSDK = {
  init,
  destroy,
  open,
  close,
};

declare global {
  interface Window {
    CallPageSDK: typeof CallPageSDK;
  }
}

window.CallPageSDK = CallPageSDK;

export default CallPageSDK;