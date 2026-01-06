// "use client"

// import { useEffect, useRef, memo } from "react"

// function TradingViewHotlistsWidget() {
//   const container = useRef()

//   useEffect(() => {
//     const script = document.createElement("script")
//     script.src = "https://s3.tradingview.com/external-embedding/embed-widget-hotlists.js"
//     script.type = "text/javascript"
//     script.async = true
//     script.innerHTML = `
//         {
//           "exchange": "BSE",
//           "colorTheme": "dark",
//           "dateRange": "1D",
//           "showChart": true,
//           "locale": "en",
//           "largeChartUrl": "",
//           "isTransparent": false,
//           "showSymbolLogo": false,
//           "showFloatingTooltip": true,
//           "plotLineColorGrowing": "rgba(129, 199, 132, 1)",
//           "plotLineColorFalling": "rgba(76, 175, 80, 1)",
//           "gridLineColor": "rgba(240, 243, 250, 0)",
//           "scaleFontColor": "rgba(219, 219, 219, 1)",
//           "belowLineFillColorGrowing": "rgba(102, 187, 106, 0.12)",
//           "belowLineFillColorFalling": "rgba(242, 54, 69, 0.12)",
//           "belowLineFillColorGrowingBottom": "rgba(41, 98, 255, 0)",
//           "belowLineFillColorFallingBottom": "rgba(41, 98, 255, 0)",
//           "symbolActiveColor": "rgba(255, 235, 59, 0.12)",
//           "width": "400",
//           "height": "550"
//         }`
//     container.current.appendChild(script)
//   }, [])

//   return (
//     <div className="tradingview-widget-container" ref={container}>
//       <div className="tradingview-widget-container__widget"></div>
//       <div className="tradingview-widget-copyright">
//         <a href="https://www.tradingview.com/markets/stocks-usa/" rel="noreferrer noopener nofollow" target="_blank">
//           <span className="blue-text">Stocks today</span>
//         </a>
//         <span className="trademark"> by TradingView</span>
//       </div>
//     </div>
//   )
// }

// export default memo(TradingViewHotlistsWidget)
