import React from 'react';

const Dashboard = () => {
  return (
    <div className="dashboard-outer">
      <div className="inner-wrp">
        <div className="container custom-container">
          <div className="dash-top-info">
            <div className="greetings-blk">
              <div className="greet-txt">
                We create fast, responsive, and secure websites that match your
                brand and grow with your business.
              </div>
            </div>
            <div className="total-count-blk">
              <div className="count-box-title">Total websites created</div>
              <span className="count">05</span>
            </div>
          </div>
          <div className="dash-listing-wrp">
            <div className="board-title">Create Website</div>
            <div className="dash-listings">
              <div className="list-items">
                <div className="item-title">Abstract – Fast food chain</div>
                <div className="progress-wrp">
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Example with label"
                    aria-valuenow="10"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar"
                      style={{ width: '10%' }}
                    ></div>
                  </div>
                  <span className="progress-perc">10%</span>
                </div>
              </div>
              <div className="list-items">
                <div className="item-title">Abstract – Fast food chain</div>
                <div className="progress-wrp">
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Example with label"
                    aria-valuenow="10"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar"
                      style={{ width: '10%' }}
                    ></div>
                  </div>
                  <span className="progress-perc">10%</span>
                </div>
              </div>
              <div className="list-items">
                <div className="item-title">Abstract – Fast food chain</div>
                <div className="progress-wrp">
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Example with label"
                    aria-valuenow="10"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar"
                      style={{ width: '10%' }}
                    ></div>
                  </div>
                  <span className="progress-perc">10%</span>
                </div>
              </div>
              <div className="list-items">
                <div className="item-title">Abstract – Fast food chain</div>
                <div className="progress-wrp">
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Example with label"
                    aria-valuenow="10"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar"
                      style={{ width: '10%' }}
                    ></div>
                  </div>
                  <span className="progress-perc">10%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Dashboard.propTypes = {};

export default Dashboard;
