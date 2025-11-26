import { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    termsOfService: false,
    emailSubscription: false,
    installKey: "",
    showRecoverKey: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add registration logic
    console.log("Register form submitted", formData);
  };

  return (
    <div className="wrap trinity-page" id="trinity-admin">
      <div className="registration-error"></div>
      <h1 className="trinity-head">Instaread - Registration</h1>

      <form method="post" id="register-site" onSubmit={handleSubmit}>
        <div className="flex-grid register">
          <div className="row">
            <div className="column">
              <section>
                <div className="section-title">Registration</div>
                <div className="trinity-section-body">
                  <div className="section-form-group">
                    <p className="description">
                      In order to activate your Instaread player installation
                    </p>

                    <p className="description">
                      Please complete your registration to Instaread services.
                    </p>

                    <div>
                      <label className="custom-checkbox">
                        <input
                          type="checkbox"
                          name="termsOfService"
                          checked={formData.termsOfService}
                          onChange={handleChange}
                        />
                        <div className="custom-hitbox"></div>
                        <div className="text-label">
                          I accept the{" "}
                          <a
                            href="https://instaread.co/terms"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Terms of Service
                          </a>
                        </div>
                      </label>
                    </div>

                    <div>
                      <label className="custom-checkbox">
                        <input
                          type="checkbox"
                          id="emailSubscription"
                          name="emailSubscription"
                          checked={formData.emailSubscription}
                          onChange={handleChange}
                        />
                        <div className="custom-hitbox"></div>
                        <div className="text-label">
                          I approve receiving occasional emails from Instaread
                          <br />
                          (we promise not to spam, and keep it professional)
                        </div>
                      </label>
                    </div>

                    <p className="description">
                      By clicking REGISTER, you agree that you have read our{" "}
                      <a
                        href="https://instaread.co/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>
                    </p>

                    {formData.showRecoverKey && (
                      <div className="recover-install-key">
                        <h4 className="site-migration">
                          Site migration/re-install
                        </h4>
                        <p className="description">
                          If you've registered before and are now migrating to
                          a new database or hosting service, please insert your
                          previous <span className="bold-text">Install Key</span>
                          .
                        </p>

                        <p className="description">
                          Your install key can be found in your previous{" "}
                          <span className="bold-text">admin panel</span>, under{" "}
                          <span className="bold-text">
                            Instaread → Info → Install key
                          </span>
                          .
                        </p>

                        <div>
                          <label htmlFor="installKey">
                            <span>Install Key:</span>
                          </label>
                          <input
                            className="custom-input"
                            type="text"
                            name="installKey"
                            id="installKey"
                            value={formData.installKey}
                            onChange={handleChange}
                            style={{ width: "100%" }}
                            spellCheck="false"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, showRecoverKey: !formData.showRecoverKey })
                      }
                      className="text-link"
                      style={{ marginBottom: "1rem" }}
                    >
                      {formData.showRecoverKey
                        ? "Hide"
                        : "Site migration/re-install"}
                    </button>
                  </div>

                  <button type="submit" className="save-button width-auto">
                    Register
                  </button>
                </div>
              </section>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

