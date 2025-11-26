import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    message: "",
    includeLogs: true,
  });

  const [status, setStatus] = useState<"idle" | "success" | "error" | "progress">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, type, value, checked } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("progress");
    // TODO: Add contact form submission logic
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <div className="wrap trinity-page" id="trinity-admin-contact-us">
      <div className="wizard-progress-wrapper">
        <div className="trinity-head">Contact us</div>
        {/* Progress component will go here */}
      </div>

      <div className="flex-grid">
        <div className="row">
          <div className="column">
            <section>
              <form method="post" onSubmit={handleSubmit}>
                <div className="section-title">Contact us</div>
                <div className="trinity-section-body">
                  <div className="section-form-group">
                    <label
                      className="section-form-title"
                      htmlFor="senderName"
                    >
                      Full name
                    </label>
                    <input
                      placeholder="Please enter your full name"
                      className="trinity-custom-contact-input"
                      type="text"
                      required
                      value={formData.name}
                      name="name"
                      id="senderName"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="section-form-group">
                    <label
                      className="section-form-title"
                      htmlFor="senderEmail"
                    >
                      Email
                    </label>
                    <input
                      placeholder="Please enter a valid email address"
                      className="trinity-custom-contact-input"
                      type="email"
                      required
                      value={formData.email}
                      name="email"
                      id="senderEmail"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="section-form-group">
                    <label
                      className="section-form-title"
                      htmlFor="senderWebsite"
                    >
                      Website
                    </label>
                    <input
                      placeholder="Please enter a valid URL address"
                      className="trinity-custom-contact-input"
                      type="url"
                      required
                      value={formData.website}
                      name="website"
                      id="senderWebsite"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="section-form-group">
                    <label
                      className="section-form-title"
                      htmlFor="senderMessage"
                    >
                      Message
                    </label>
                    <textarea
                      placeholder="Tell us more..."
                      className="custom-textarea"
                      required
                      rows={5}
                      name="message"
                      id="senderMessage"
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="section-form-group">
                    <label
                      className="section-form-title"
                      htmlFor="includeLogs"
                    >
                      Include logs:
                    </label>
                    <label htmlFor="includeLogs" className="custom-checkbox">
                      <div className="text-label">Include logs</div>
                      <input
                        type="checkbox"
                        name="includeLogs"
                        id="includeLogs"
                        checked={formData.includeLogs}
                        onChange={handleChange}
                        value="1"
                      />
                      <div className="custom-hitbox"></div>
                    </label>
                    <p className="description">
                      Select this option if you have some issues, so we can
                      check your plugin logs
                    </p>
                  </div>

                  <div className="trinity-send-wrapper">
                    <div className="trinity-submit-wrapper">
                      <span className="trinity-status-wrapper">
                        {status === "success" && (
                          <span className="status success">
                            <span
                              className="dashicons dashicons-yes"
                              style={{ color: "green" }}
                            ></span>
                            <span>Message successfully sent!</span>
                          </span>
                        )}
                        {status === "error" && (
                          <span className="status error">
                            <span
                              className="dashicons dashicons-dismiss"
                              style={{ color: "red" }}
                            ></span>
                            <span>
                              A problem occurred while sending. Please try again
                              later
                            </span>
                          </span>
                        )}
                        {status === "progress" && (
                          <span className="status progress">
                            <span className="dashicons dashicons-update"></span>
                            <span className="description">Sending...</span>
                          </span>
                        )}
                      </span>
                    </div>
                    <button type="submit" className="trinity-contact-us-button">
                      Send
                    </button>
                  </div>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

