import { useState } from "react";

export default function PostManagement() {
  const [formData, setFormData] = useState({
    action: "",
    rangeBeforeAfter: "after",
    rangeDate: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRadioChange = (value: string) => {
    setFormData({
      ...formData,
      action: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add post management logic
    console.log("Post management form submitted", formData);
  };

  return (
    <div className="wrap trinity-page" id="trinity-admin-post-management">
      <div className="wizard-progress-wrapper">
        <div className="trinity-head">Post Management</div>
        {/* Progress component will go here */}
      </div>

      <form
        action="#"
        method="post"
        name="instaread_post_management"
        onSubmit={handleSubmit}
      >
        <div className="flex-grid">
          <div className="row">
            <div className="column">
              <section style={{ width: "100%" }}>
                <div className="section-title">Manage posts</div>
                <div className="trinity-section-body">
                  <div className="section-form-group">
                    <label className="section-form-title">
                      <input
                        type="radio"
                        name="post-management-action"
                        value="activate-all-posts"
                        checked={formData.action === "activate-all-posts"}
                        onChange={() => handleRadioChange("activate-all-posts")}
                        required
                      />
                      <span>Enable on all posts</span>
                    </label>
                    <p className="description">
                      Enable Instaread Player on all posts
                    </p>
                  </div>

                  <div className="section-form-group">
                    <label className="section-form-title">
                      <input
                        type="radio"
                        name="post-management-action"
                        value="activate-all-posts-range"
                        checked={formData.action === "activate-all-posts-range"}
                        onChange={() =>
                          handleRadioChange("activate-all-posts-range")
                        }
                        required
                      />
                      <span>
                        Enable on all posts published
                        <select
                          name="range-before-after"
                          value={formData.rangeBeforeAfter}
                          onChange={handleChange}
                          style={{ margin: "0 0.5rem" }}
                        >
                          <option value="after">After</option>
                          <option value="before">Before</option>
                        </select>
                        <input
                          type="date"
                          name="range-date"
                          value={formData.rangeDate}
                          onChange={handleChange}
                        />
                      </span>
                    </label>
                    <p className="description">
                      Enable Instaread Player on all posts for selected date
                      range
                    </p>
                  </div>

                  <div className="section-form-group">
                    <label className="section-form-title">
                      <input
                        type="radio"
                        name="post-management-action"
                        value="manual"
                        checked={formData.action === "manual"}
                        onChange={() => handleRadioChange("manual")}
                        required
                      />
                      <span>Manually choose the posts to enable the player on</span>
                    </label>
                    <p className="description">
                      Will redirect to Posts edit page where you can do it by
                      yourself
                    </p>
                  </div>

                  <div className="hl"></div>

                  <div className="section-form-group">
                    <label className="section-form-title">
                      <input
                        type="radio"
                        name="post-management-action"
                        value="deactivate-all-posts"
                        checked={formData.action === "deactivate-all-posts"}
                        onChange={() =>
                          handleRadioChange("deactivate-all-posts")
                        }
                        required
                      />
                      <span>Disable on all posts</span>
                    </label>
                    <p className="description">
                      Disable Instaread Player for all posts
                    </p>
                  </div>

                  <button type="submit" className="save-button">
                    Submit
                  </button>
                </div>
              </section>
              <section style={{ width: "100%" }} className="guides">
                <div className="section-title">Guides</div>
                <div className="trinity-section-body">
                  <div className="section-form-group">
                    <a
                      href="https://instaread.co/manage-posts"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      How to manage active posts
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

