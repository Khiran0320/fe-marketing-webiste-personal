// TradingViewWidget.jsx

import { useEffect, useRef } from "react";

let tvScriptLoadingPromise;

export default function TradingViewWidget({ ...props }) {
  const onLoadScriptRef = useRef();

  useEffect(() => {
    onLoadScriptRef.current = createWidget;

    if (!tvScriptLoadingPromise) {
      tvScriptLoadingPromise = new Promise((resolve) => {
        const script = document.createElement("script");
        script.id = "tradingview-widget-loading-script";
        script.src = "https://s3.tradingview.com/tv.js";
        script.type = "text/javascript";
        script.onload = resolve;

        document.head.appendChild(script);
      });
    }

    tvScriptLoadingPromise.then(() => onLoadScriptRef.current && onLoadScriptRef.current());

    return () => (onLoadScriptRef.current = null);

    function createWidget() {
      if (document.getElementById("tradingview_8f694") && "TradingView" in window) {
        new window.TradingView.widget({
          autosize: true,
          symbol: "CSE:FNQ",
          interval: "W",
          timezone: "Etc/UTC",
          theme: "light",
          style: "3",
          locale: "en",
          preset: "mobile",
          enable_publishing: false,
          hide_top_toolbar: true,
          withdateranges: true,
          allow_symbol_change: true,
          save_image: false,
          container_id: "tradingview_8f694",
        });
      }
    }
  }, []);

  return (
    <div className="tradingview-widget-container">
      <div id="tradingview_8f694" style={{ height: props.height }} />
    </div>
  );
}

// TradingViewWidget.jsx

import { useEffect, useRef } from "react";

let tvScriptLoadingPromise;

export default function TradingViewWidget({ ...props }) {
  const onLoadScriptRef = useRef();

  useEffect(() => {
    onLoadScriptRef.current = createWidget;

    if (!tvScriptLoadingPromise) {
      tvScriptLoadingPromise = new Promise((resolve) => {
        const script = document.createElement("script");
        script.id = "tradingview-widget-loading-script";
        script.src = "https://s3.tradingview.com/tv.js";
        script.type = "text/javascript";
        script.onload = resolve;

        document.head.appendChild(script);
      });
    }

    tvScriptLoadingPromise.then(() => onLoadScriptRef.current && onLoadScriptRef.current());

    return () => (onLoadScriptRef.current = null);

    function createWidget() {
      if (document.getElementById("tradingview_8f694") && "TradingView" in window) {
        new window.TradingView.widget({
          autosize: true,
          symbol: "CSE:FNQ",
          interval: "W",
          timezone: "Etc/UTC",
          theme: "light",
          style: "3",
          locale: "en",
          preset: "mobile",
          enable_publishing: false,
          hide_top_toolbar: true,
          withdateranges: true,
          allow_symbol_change: true,
          save_image: false,
          container_id: "tradingview_8f694",
        });
      }
    }
  }, []);

  return (
    <div className="tradingview-widget-container">
      <div id="tradingview_8f694" style={{ height: props.height }} />
    </div>
  );
}
