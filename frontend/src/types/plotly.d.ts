declare module "plotly.js-dist-min" {
  const Plotly: any;
  export default Plotly;
}

declare module "react-plotly.js/factory" {
  import { type ComponentType } from "react";
  export default function createPlotlyComponent(plotly: any): ComponentType<any>;
}
