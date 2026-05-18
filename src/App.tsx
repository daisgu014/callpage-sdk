import "./style.css";

export type CallPageAppProps = {
  token: string;
  theme?: "light" | "dark";
};

export function App({ token, theme = "light" }: CallPageAppProps) {
  return (
    <div className={`callpage-widget callpage-widget--${theme}`}>
      <button className="callpage-button">
        CallPage SDK
      </button>

      <div className="callpage-box">
        <strong>SDK is running</strong>
        <p>Token: {token}</p>
      </div>
    </div>
  );
}