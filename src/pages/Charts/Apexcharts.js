import React from "react"

// import apexChart
import LineApexChart from "../AllCharts/apex/chartapex"
import DashedLine from "../AllCharts/apex/dashedLine"
import SplineArea from "../AllCharts/apex/SplineArea"
import Apaexlinecolumn from "../AllCharts/apex/apaexlinecolumn"
import ColumnWithDataLabels from "../AllCharts/apex/ColumnWithDataLabels"
import BarChart from "../AllCharts/apex/barchart"

import CandlestickChart from '../AllCharts/apex/candlestickchart';
import TimelineChart from '../AllCharts/apex/timelinechart';
import TimelinedistributedChart from '../AllCharts/apex/timelinedistributedchart';

import LineColumnArea from "../AllCharts/apex/LineColumnArea"
import RadialChart from "../AllCharts/apex/RadialChart"
import PieChart from "../AllCharts/apex/PieChart"
import DonutChart from "../AllCharts/apex/dountchart"

import BubbleChart from '../AllCharts/apex/bubblechart';
import ScatterChart from '../AllCharts/apex/scatterchart';
import HeatmapChart from '../AllCharts/apex/heatmapchart';
import TreemapChart from '../AllCharts/apex/treemapchart';
import RadialAngleChart from '../AllCharts/apex/radialanglechart';
import RadarChart from '../AllCharts/apex/radarchart';
import RadarMultipleChart from '../AllCharts/apex/radarmultiplechart';
import PolarareaChart from '../AllCharts/apex/polarareachart';
import PolarareaMonochromeChart from '../AllCharts/apex/polarareamonochromechart';

import MixBarChart from '../AllCharts/rechart/MixBarChart';
import VerticalComposedChart from '../AllCharts/rechart/VerticalComposedChart';
import ThreeDimScatterChart from '../AllCharts/rechart/ThreeDimScatterChart';
import SpecifiedDomainRadarChart from '../AllCharts/rechart/SpecifiedDomainRadarChart';
import SimpleRadialBarChart from '../AllCharts/rechart/SimpleRadialBarChart';
import CustomActiveShapePieChart from '../AllCharts/rechart/CustomActiveShapePieChart';

import { Row, Col, Card, CardBody, CardTitle } from "reactstrap"
//Import Breadcrumb
import Breadcrumbs from "../../components/Common/Breadcrumb"

const Apexchart = () => {
  document.title = "Charts | Samply - React Admin & Dashboard Template";

  return (
    <React.Fragment>
      <div className="page-content">        
        <div className="container-fluid">
          <Breadcrumbs title="Charts" breadcrumbItem="Charts" />
          <Row>
            <Col lg={12}>
              <Card>
                <CardBody>
                  <CardTitle className="h4 mb-3">Apex Chart</CardTitle>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-3">Line with Data Labels</h4>
                          <LineApexChart />
                        </CardBody>
                      </Card>
                    </Col>

                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-3">Dashed Line</h4>
                          <DashedLine />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-3">Spline Area</h4>
                          <SplineArea />
                        </CardBody>
                      </Card>
                    </Col>

                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-3">Column Chart</h4>
                          <Apaexlinecolumn />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">
                            Column with Data Labels{' '}
                          </h4>
                          <ColumnWithDataLabels />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Bar Chart</h4>
                          <BarChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">
                            Line, Column & Area Chart{' '}
                          </h4>
                          <LineColumnArea />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Candlestick Chart</h4>
                          <CandlestickChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Basic Timeline Chart</h4>
                          <TimelineChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Timeline Distributed</h4>
                          <TimelinedistributedChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Bubble Chart</h4>
                          <BubbleChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Scatter Chart</h4>
                          <ScatterChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Heatmap Chart</h4>
                          <HeatmapChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Treemap Chart</h4>
                          <TreemapChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Pie Chart</h4>
                          <PieChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Donut Chart</h4>
                          <DonutChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Radial Chart</h4>
                          <RadialChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Timeline Distributed Radial Chart</h4>
                          <RadialAngleChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Radar Chart</h4>
                          <RadarChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Radar multiple Chart</h4>
                          <RadarMultipleChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Polar Area Chart</h4>
                          <PolarareaChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col lg={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">Polar Area Monochrome Chart</h4>
                          <PolarareaMonochromeChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                </CardBody>
              </Card>
              <Card>

                <CardBody>
                  <h4 className="font-size-14 mb-4">Re Charts</h4>
                  <Row>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">SimpleLine Chart</h4>
                          <MixBarChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">SimpleArea Chart</h4>
                          <VerticalComposedChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                  <Row>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">ThreeDimScatter Chart</h4>
                          <ThreeDimScatterChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">SpecifiedDomain Radar Chart</h4>
                          <SpecifiedDomainRadarChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                  <Row>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">SimpleRadialBar Chart</h4>
                          <SimpleRadialBarChart />
                        </CardBody>
                      </Card>
                    </Col>
                    <Col xl={6}>
                      <Card>
                        <CardBody>
                          <h4 className="font-size-14 mb-4">CustomActiveShapePie Chart</h4>
                          <CustomActiveShapePieChart />
                        </CardBody>
                      </Card>
                    </Col>
                  </Row>
                </CardBody>
              </Card>

            </Col>
          </Row>
        </div>
      </div>
    </React.Fragment>
  )
}

export default Apexchart
