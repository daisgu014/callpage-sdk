import React from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import { App } from "./App";
import type { CallPageAppProps } from "./App";

export type CallPageInitOptions = CallPageAppProps & {
  containerId?: string;
};

let root: Root | null = null;
let container: HTMLElement | null = null;

function createContainer(containerId?: string) {
  if (containerId) {
    const target = document.getElementById(containerId);

    if (!target) {
      throw new Error(`Container with id "${containerId}" not found`);
    }

    return target;
  }

  const existing = document.getElementById("callpage-sdk-root");

  if (existing) {
    return existing;
  }

  const div = document.createElement("div");
  div.id = "callpage-sdk-root";
  document.body.appendChild(div);

  return div;
}

export function init(options: CallPageInitOptions) {
  if (!options.token) {
    throw new Error("CallPageSDK token is required");
  }

  container = createContainer(options.containerId);

  if (!root) {
    root = createRoot(container);
  }

  root.render(
    <React.StrictMode>
      <App token={options.token} theme={options.theme} />
    </React.StrictMode>
  );
}

export function destroy() {
  if (root) {
    root.unmount();
    root = null;
  }

  if (container?.id === "callpage-sdk-root") {
    container.remove();
  }

  container = null;
}

export function open() {
  console.log("CallPageSDK open");
}

export function close() {
  console.log("CallPageSDK close");
}