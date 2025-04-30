import React, { useEffect } from 'react';
import dashboardStore from '../../../store/dashboardReducer';
import userStore from '../../../store/userReducer';

const Dashboard = () => {
  const { getDashboardData, dashboardData } = dashboardStore();
  const { userDetail } = userStore();

  const dashboardConfig = {
    users_count: { label: 'No. Of Users', icon: 'img/clients.svg' },
    website_count: { label: 'No. of Websites', icon: 'img/websites.svg' },
    category_count: { label: 'No. Of Category', icon: 'img/category.svg' },
    subCategory_count: {
      label: 'No. Of Sub Category',
      icon: 'img/sub_category.svg',
    },
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <div className="page-body">
      <div className="prospect">
        <div className="container-fluid">
          <div className="greetings-blk">
            <div className="greetings-title">
              Hi {userDetail?.first_name} {userDetail?.last_name||""} 👋
            </div>
            <div className="greetings-txt">
              Today is a new day. It's your day. You shape it. Sign in to
              <br /> start managing your projects.
            </div>
          </div>
          <div className="count-section">
            {Object.keys(dashboardConfig ?? {}).map((e) => (
              <div className="card">
                <div className="icon project">
                  <img src={dashboardConfig?.[e]?.icon} />
                </div>
                <div className="card-cont">
                  <div className="sub-heading">
                    {dashboardConfig?.[e]?.label}
                  </div>
                  <div className="count-slot">{dashboardData?.[e]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
