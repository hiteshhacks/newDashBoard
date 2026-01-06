// // "use client"

// // import { useEffect, useRef, memo } from "react"

// // function TradingViewMarketSummary() {
// //   const containerRef = useRef<HTMLDivElement | null>(null)

// //   useEffect(() => {
// //     if (!containerRef.current) return

// //     containerRef.current.innerHTML = ""

// //     const script = document.createElement("script")
// //     script.type = "module"
// //     script.src =
// //       "https://widgets.tradingview-widget.com/w/en/tv-market-summary.js"

// //     containerRef.current.appendChild(script)
// //   }, [])

// //   return (
// //     <div className="w-full mt-6">
// //       <tv-market-summary
// //         exchange="BSE"
// //         show-time-range
// //         layout-mode="grid"
// //         theme="dark"
// //       ></tv-market-summary>
// //     </div>
// //   )
// // }

// // export default memo(TradingViewMarketSummary)



// // "use client"

// // import { useEffect, useRef, memo } from "react"

// // function TradingViewMarketSummary() {
// //   const containerRef = useRef<HTMLDivElement | null>(null)

// //   useEffect(() => {
// //     if (!containerRef.current) return

// //     // Prevent duplicate scripts
// //     containerRef.current.innerHTML = ""

// //     const script = document.createElement("script")
// //     script.type = "module"
// //     script.src =
// //       "https://widgets.tradingview-widget.com/w/en/tv-market-summary.js"

// //     containerRef.current.appendChild(script)
// //   }, [])

// //   return (
// //     <div className="w-full mt-6" ref={containerRef}>
// //       <tv-market-summary
// //         exchange="BSE"
// //         show-time-range
// //         layout-mode="grid"
// //         theme="dark"
// //       ></tv-market-summary>
// //     </div>
// //   )
// // }

// // export default memo(TradingViewMarketSummary)


// "use client"

// import { useEffect, useRef, memo } from "react"

// function TradingViewMarketSummary() {
//   const containerRef = useRef<HTMLDivElement | null>(null)

//   useEffect(() => {
//     if (!containerRef.current) return

//     containerRef.current.innerHTML = ""

//     const script = document.createElement("script")
//     script.type = "module"
//     script.src =
//       "https://widgets.tradingview-widget.com/w/en/tv-market-summary.js"

//     containerRef.current.appendChild(script)
//   }, [])

//   return (
//     <div className="w-full mt-6" ref={containerRef}>
//       <tv-market-summary
//         exchange="BSE"
//         show-time-range
//         layout-mode="grid"
//         theme="dark"
//       ></tv-market-summary>
//     </div>
//   )
// }

// export default memo(TradingViewMarketSummary)
"use client"

import { useEffect, useRef, memo } from "react"

function TradingViewMarketSummary() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Clear previous widget (important for React re-renders)
    containerRef.current.innerHTML = ""

    const script = document.createElement("script")
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js"
    script.type = "text/javascript"
    script.async = true
    script.innerHTML = JSON.stringify({
      colorTheme: "dark",
      dateRange: "1D",
      showChart: true,
      locale: "en",
      width: "100%",
      height: "500",
      largeChartUrl: "",
      isTransparent: false,
      showSymbolLogo: false,
      showFloatingTooltip: false,
      plotLineColorGrowing: "rgba(76, 175, 80, 1)",
      plotLineColorFalling: "rgba(242, 54, 69, 1)",
      gridLineColor: "rgba(240, 243, 250, 0)",
      scaleFontColor: "#DBDBDB",
      belowLineFillColorGrowing: "rgba(76, 175, 80, 0.12)",
      belowLineFillColorFalling: "rgba(242, 54, 69, 0.12)",
      symbolActiveColor: "rgba(212, 175, 55, 0.12)",
      tabs: [
        {
          title: "BSE",
          symbols: [
            { s: "BSE:SENSEX", d: "SENSEX" },
            { s: "BSE:BANKEX", d: "BANKEX" }
          ],
          originalTitle: "BSE"
        }
      ]
    })

    containerRef.current.appendChild(script)
  }, [])

  return (
    <div className="tradingview-widget-container mt-6" ref={containerRef}>
      <div className="tradingview-widget-container__widget"></div>
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Market Summary</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div>
    </div>
  )
}

export default memo(TradingViewMarketSummary)
