// ==========================================================================
// ✅ TRUTHLENS AI — FINAL FIXED JAVASCRIPT
// ==========================================================================

// ==========================================================================
// 📰 1. NEWS VERIFICATION SYSTEM
// ==========================================================================

const newsForm = document.getElementById("newsForm");

if (newsForm) {
  newsForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Collect Form Data
    const newsFormData = {
      name: document.getElementById("userName").value.trim(),
      email: document.getElementById("userEmail").value.trim(),
      url: document.getElementById("blogLink").value.trim()
    };

    // Validate Empty Inputs
    if (!newsFormData.name || !newsFormData.email || !newsFormData.url) {
      alert("Please fill all fields.");
      return;
    }

    // Loading UI
    const resultBox = document.getElementById("result-box");

    resultBox.innerHTML = `
      <div style="
        margin-top: 20px;
        padding: 20px;
        border-radius: 12px;
        background: #0b132b;
        border: 2px solid #3b82f6;
        color: white;
        text-align: center;
        font-family: sans-serif;">
        ⏳ Verifying your article... Please wait.
      </div>
    `;

    try {
      // CONNECT TO N8N VERIFY WORKFLOW
      const response = await fetch(
        "https://mohdkumick.app.n8n.cloud/webhook/verify-news",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newsFormData)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const aiData = await response.json();
      console.log("AI RESPONSE:", aiData);

      // Safety Default
      const status = aiData.status || "Unknown";

      // Dynamic Color Logic
      let statusColor = "#38ef7d";
      if (status.toLowerCase() === "fake") statusColor = "#ff4a4a";
      if (status.toLowerCase() === "suspicious") statusColor = "#ffb020";

      // Friendly verdict line (no sources, no claim counts)
      let verdictMessage = "";
      const s = status.toLowerCase();
      if (s === "verified") verdictMessage = "This news appears to be credible.";
      else if (s === "suspicious") verdictMessage = "This news could not be fully verified. Read with caution.";
      else if (s === "fake") verdictMessage = "This news appears to be misleading or false.";
      else verdictMessage = "We could not determine the credibility of this article.";

      // Render Final Result
      resultBox.innerHTML = `
        <div style="
          margin-top:20px;
          padding:25px;
          border-radius:12px;
          background:#0b132b;
          border:2px solid ${statusColor};
          color:white;
          font-family:sans-serif;
          text-align:center;">
          <h2 style="color:${statusColor}; margin-bottom:15px; text-transform:uppercase;">
            ${status}
          </h2>
          <p style="line-height:1.8; color:#cbd5e1; font-size:16px;">
            ${verdictMessage}
          </p>
        </div>
      `;
    } catch (error) {
      console.error("Verification Error:", error);

      resultBox.innerHTML = `
        <div style="
          margin-top: 20px;
          padding: 20px;
          border-radius: 12px;
          background: #0b132b;
          border: 2px solid red;
          color: white;
          text-align: center;
          font-family: sans-serif;">
          ❌ Could not connect to TruthLens AI server.
        </div>
      `;
    }
  });
}

// ==========================================================================
// 🔐 2. USER SIGNUP SYSTEM
// ==========================================================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const userRegistrationPayload = {
      name: document.getElementById("signupName").value.trim(),
      email: document.getElementById("signupEmail").value.trim(),
      password: document.getElementById("signupPassword").value.trim()
    };

    if (
      !userRegistrationPayload.name ||
      !userRegistrationPayload.email ||
      !userRegistrationPayload.password
    ) {
      alert("Please fill all signup fields.");
      return;
    }

    try {
      const response = await fetch(
        "https://mohdkumick.app.n8n.cloud/webhook/auth-signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userRegistrationPayload)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      console.log("Signup Response:", data);

      alert("✅ Signup successful!");
      window.location.href = "login.html";
    } catch (error) {
      console.error("Signup Error:", error);
      alert("❌ Could not connect to signup server.");
    }
  });
}

// ==========================================================================
// 🔑 3. USER LOGIN SYSTEM
// ==========================================================================

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", async function () {
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");

    if (!emailInput || !passwordInput) {
      console.error("Login input IDs not found.");
      return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch(
        "https://mohdkumick.app.n8n.cloud/webhook/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      console.log("Login Response:", data);

      if (data.success === true) {
        alert("✅ Login successful");
        window.location.href = "verify.html";
      } else {
        alert("❌ Invalid email or password");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("❌ Could not connect to login server.");
    }
  });
}
