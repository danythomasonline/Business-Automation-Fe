import React from 'react';

function NoTableData({ columns }) {
  return (
    <tbody>
      <tr>
        <td colSpan={columns?.length || 6}>
          <div class="row">
            <div class="col">
              <div class="no-data-wrp">
                <div class="content-wrp">
                  <div class="img-wrp">
                    <img src="img/no-data-icon.svg" alt="" />
                  </div>
                  <div class="title-txt">No Data Found</div>
                </div>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </tbody>
  );
}

export default NoTableData;
