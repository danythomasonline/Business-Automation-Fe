import React from 'react';

const Dashboard = () => {
  return (
    <div className="page-body">
      <div className="prospect">
        <div className="container-fluid">
          <div className="greetings-blk">
            <div className="greetings-title">Hi Admin 👋</div>
            <div className="greetings-txt">
              Today is a new day. It's your day. You shape it. Sign in to
              <br /> start managing your projects.
            </div>
          </div>
          <div className="count-section">
            <div className="card">
              <div className="icon project">
                <img src="img/user-dash.svg" />
              </div>
              <div className="card-cont">
                <div className="sub-heading">No. Of Users</div>
                <div className="count-slot">94</div>
              </div>
            </div>
            <div className="card">
              <div className="icon project">
                <img src="img/web-dash.svg" />
              </div>
              <div className="card-cont">
                <div className="sub-heading">No. of Websites</div>
                <div className="count-slot">94</div>
              </div>
            </div>
            <div className="card">
              <div className="icon project">
                <img src="img/category-dash.svg" />
              </div>
              <div className="card-cont">
                <div className="sub-heading">No. Of Category</div>
                <div className="count-slot">94</div>
              </div>
            </div>
            <div className="card">
              <div className="icon project">
                <img src="img/sub-category-dash.svg" />
              </div>
              <div className="card-cont">
                <div className="sub-heading">No. Of Sub Category</div>
                <div className="count-slot">94</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
