export default function Info() {
  return (
    <div className="wrap trinity-page" id="trinity-admin-info">
      <div className="wizard-progress-wrapper">
        <div className="trinity-head">Info</div>
        {/* Progress component will go here */}
      </div>

      <div className="flex-grid">
        <div className="row">
          <div className="column">
            <section>
              <div className="section-title">Installation Information</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <h4>Install Key</h4>
                  <p className="description">
                    Your unique installation key (will be generated after
                    registration)
                  </p>
                  <div className="info-box">
                    <code>Not yet registered</code>
                  </div>
                </div>

                <div className="section-form-group">
                  <h4>View Key</h4>
                  <p className="description">
                    Your view key for accessing the player
                  </p>
                  <div className="info-box">
                    <code>Not yet registered</code>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="section-title">Credits</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <p>N/A</p>
                  <p className="description">
                    Amount of articles used to audify
                  </p>
                </div>
              </div>
            </section>

            <section>
              <div className="section-title">Technical Configuration</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <table className="trinity-inner">
                    <thead>
                      <tr>
                        <td>
                          <span className="bold-text">Parameter name</span>
                        </td>
                        <td>
                          <span className="bold-text">
                            Minimum required value
                          </span>
                        </td>
                        <td>
                          <span className="bold-text">Actual value</span>
                        </td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>WordPress</td>
                        <td>5.2</td>
                        <td>Current Version</td>
                      </tr>
                      <tr>
                        <td>PHP</td>
                        <td>7.2</td>
                        <td>Current Version</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

