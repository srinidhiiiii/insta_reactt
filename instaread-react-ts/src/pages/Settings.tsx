import { useState } from "react";

export default function Settings() {
  const [formData, setFormData] = useState({
    skipTags: "",
    allowShortcodes: "",
    playerLabel: "",
    poweredBy: true,
    preconnect: true,
    newPostDefault: true,
    checkForLoop: false,
    activateOnApi: false,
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
    // TODO: Add settings save logic
    console.log("Settings form submitted", formData);
  };

  return (
    <form
      className="trinity-page-wrapper"
      action="options.php"
      name="settings"
      method="post"
      onSubmit={handleSubmit}
    >
      <div className="wrap trinity-page" id="trinity-admin">
        <div className="wizard-progress-wrapper">
          <div className="trinity-head">Instaread</div>
          {/* Progress component will go here */}
        </div>
        <div className="flex-grid">
          <div className="column column-left">
            <section>
              <div className="section-title">Textual Configuration</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="skipTags"
                  >
                    Skip HTML tags:
                  </label>
                  <input
                    type="text"
                    placeholder="Example: htmltag1, htmltag2"
                    className="custom-input"
                    name="skipTags"
                    id="skipTags"
                    value={formData.skipTags}
                    onChange={handleChange}
                  />
                  <p className="description">
                    Enter HTML tags that should be ignored while reading the
                    text using comma delimiter, e.g. img, i, footer.
                  </p>
                </div>

                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="allowShortcodes"
                  >
                    Allow shortcodes:
                  </label>
                  <input
                    type="text"
                    placeholder="Example: vc_row,vc_column,vc_column_text"
                    className="custom-input"
                    name="allowShortcodes"
                    id="allowShortcodes"
                    value={formData.allowShortcodes}
                    onChange={handleChange}
                  />
                  <p className="description">
                    By default, no shortcodes are executed. Only add shortcodes
                    required for article text. Use comma delimited for multiple
                    values.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <div className="section-title">Player Settings</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="playerLabel"
                  >
                    Player label:
                  </label>
                  <input
                    placeholder="Enter label"
                    type="text"
                    value={formData.playerLabel}
                    name="playerLabel"
                    id="playerLabel"
                    className="custom-input"
                    onChange={handleChange}
                  />
                  <p className="description">
                    Set optional text to be visible within the player, above the
                    audio progress bar (HTML tags are supported with this label)
                  </p>
                </div>

                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="poweredBy"
                  >
                    Help us reach new users:
                  </label>
                  <label htmlFor="poweredBy" className="custom-checkbox powered-by-inline-flex">
                    <div className="text-label">
                      Display Powered by Instaread
                    </div>
                    <input
                      type="checkbox"
                      name="poweredBy"
                      id="poweredBy"
                      checked={formData.poweredBy}
                      onChange={handleChange}
                    />
                    <div className="custom-hitbox"></div>
                  </label>
                  <p className="description">
                    Show your support by enabling the (very small) "Powered by
                    Instaread" credit text to appear on the player
                  </p>
                </div>

                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="preconnect"
                  >
                    Resource Preconnect:
                  </label>
                  <label htmlFor="preconnect" className="custom-checkbox">
                    <div className="text-label">Pre connect ON</div>
                    <input
                      type="checkbox"
                      name="preconnect"
                      id="preconnect"
                      checked={formData.preconnect}
                      onChange={handleChange}
                    />
                    <div className="custom-hitbox"></div>
                  </label>
                  <p className="description">
                    This option let you to choose if you want to improve player
                    loading speed by using preconnect
                  </p>
                </div>

                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="newPostDefault"
                  >
                    New post default:
                  </label>
                  <label htmlFor="newPostDefault" className="custom-checkbox">
                    <div className="text-label">Add to all new posts</div>
                    <input
                      type="checkbox"
                      name="newPostDefault"
                      id="newPostDefault"
                      checked={formData.newPostDefault}
                      onChange={handleChange}
                    />
                    <div className="custom-hitbox"></div>
                  </label>
                  <p className="description">
                    Enable this to make sure that the Instaread player will be
                    added to each new post you publish.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <div className="section-title">Advanced Settings</div>
              <div className="trinity-section-body">
                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="checkForLoop"
                  >
                    Render player with 3rd party theme posts, e.g. Divi,
                    Bespoke, etc.
                  </label>
                  <label htmlFor="checkForLoop" className="custom-checkbox">
                    <div className="text-label">Enable</div>
                    <input
                      type="checkbox"
                      name="checkForLoop"
                      id="checkForLoop"
                      checked={formData.checkForLoop}
                      onChange={handleChange}
                    />
                    <div className="custom-hitbox"></div>
                  </label>
                  <p className="description" style={{ color: "red" }}>
                    Enable this checkbox when using 3rd party themes such as
                    Divi. Please verify that the player appears as you expect it.
                  </p>
                </div>
                <div className="section-form-group">
                  <label
                    className="section-form-title"
                    htmlFor="activateOnApi"
                  >
                    Enable Instaread Player on API post creation
                  </label>
                  <label htmlFor="activateOnApi" className="custom-checkbox">
                    <div className="text-label">Enable</div>
                    <input
                      type="checkbox"
                      name="activateOnApi"
                      id="activateOnApi"
                      checked={formData.activateOnApi}
                      onChange={handleChange}
                    />
                    <div className="custom-hitbox"></div>
                  </label>
                  <p className="description">
                    Use this setting to enable Instaread Player on posts created
                    by WordPress APIs. Please note that the primary setting for
                    'New post default' Should also be set to 'On' for this
                    setting to take effect.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="column column-right">
            <section className="trinity-guide">
              <div className="trinity-section-body">
                <div>
                  Get started with your Instaread Player on WordPress
                </div>
                <div>
                  <a
                    target="_blank"
                    href="https://instaread.co/guide"
                    rel="noopener noreferrer"
                  >
                    WordPress Installation Guide
                  </a>
                </div>
              </div>
            </section>

            <section className="save-and-odds">
              <div className="save-and-odds-positioning">
                <button type="submit" className="save-button">
                  Save Changes
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </form>
  );
}

