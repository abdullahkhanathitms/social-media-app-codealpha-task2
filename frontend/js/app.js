/* ============================================================
   Sastagram — app.js
   Boots whichever page is loaded: highlights the active nav
   item, wires the Create Post modal (present on every page),
   and calls the right init function for the current page based
   on document.body.dataset.page.
   ============================================================ */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    hydrateCurrentUserChrome();
    setActiveNav();
    setupCreatePostModal();
    setupMoreMenu();

    const page = document.body.dataset.page;
    const initFns = {
      home: initHomePage,
      profile: initProfilePage,
      explore: initExplorePage,
      search: initSearchPage,
      notifications: initNotificationsPage
    };
    if (initFns[page]) initFns[page]();
  });

  function initTheme() {
    const savedTheme = localStorage.getItem("sastagram_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    document.querySelectorAll("[data-toggle-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("sastagram_theme", next);
        showToast(next === "dark" ? "Switched to Dark Appearance 🌙" : "Switched to Light Appearance ☀️");
      });
    });
  }

  /* -------------------- Shared chrome -------------------- */

  function hydrateCurrentUserChrome() {
    SastaAPI.getCurrentUser().then((me) => {
      document.querySelectorAll("[data-current-user-avatar]").forEach((el) => {
        el.src = me.profileImage;
        el.alt = me.username;
      });
      document.querySelectorAll("[data-current-user-username]").forEach((el) => {
        el.textContent = me.username;
      });
      document.querySelectorAll("[data-current-user-name]").forEach((el) => {
        el.textContent = me.name;
      });
      document.querySelectorAll("[data-current-user-link]").forEach((el) => {
        el.href = `profile.html?u=${me.id}`;
      });
    });
  }

  function setActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      const isActive = link.dataset.navLink === page;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
    });
  }

  function setupMoreMenu() {
    const moreBtn = document.querySelector("[data-more-btn]");
    const moreMenu = document.querySelector("[data-more-menu]");
    if (!moreBtn || !moreMenu) return;
    moreBtn.addEventListener("click", () => {
      const isOpen = moreMenu.classList.toggle("is-open");
      moreBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!moreMenu.contains(e.target) && e.target !== moreBtn && !moreBtn.contains(e.target)) {
        moreMenu.classList.remove("is-open");
        moreBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function setupAuthModal() {
    const modal = document.querySelector("[data-auth-modal]");
    if (!modal) return;

    document.querySelectorAll("[data-open-auth]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(modal);
      });
    });

    modal.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(modal));
    });

    const errorEl = modal.querySelector("[data-auth-error]");
    const loginForm = modal.querySelector('[data-auth-form="login"]');
    const regForm = modal.querySelector('[data-auth-form="register"]');
    const tabs = modal.querySelectorAll("[data-auth-tab]");

    function switchTab(targetTab) {
      tabs.forEach((tab) => {
        const isActive = tab.dataset.authTab === targetTab;
        tab.classList.toggle("is-active", isActive);
      });
      if (loginForm) loginForm.hidden = targetTab !== "login";
      if (regForm) regForm.hidden = targetTab !== "register";
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = "";
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => switchTab(tab.dataset.authTab));
    });

    modal.querySelectorAll("[data-switch-auth]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.switchAuth));
    });

    modal.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = btn.previousElementSibling;
        if (input && input.type) {
          const isPass = input.type === "password";
          input.type = isPass ? "text" : "password";
          btn.textContent = isPass ? "🙈" : "👁️";
        }
      });
    });

    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (errorEl) errorEl.hidden = true;
        const usernameOrEmail = loginForm.querySelector("#loginUser").value;
        const password = loginForm.querySelector("#loginPass").value;

        SastaAPI.login({ usernameOrEmail, password })
          .then((res) => {
            closeModal(modal);
            showToast(`Welcome back, ${res.user.name || res.user.username}! 👋`);
            loginForm.reset();
          })
          .catch((err) => {
            if (errorEl) {
              errorEl.textContent = err.message || "Login failed. Check credentials.";
              errorEl.hidden = false;
            }
          });
      });
    }

    if (regForm) {
      regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (errorEl) errorEl.hidden = true;
        const name = regForm.querySelector("#regName").value;
        const username = regForm.querySelector("#regUser").value;
        const email = regForm.querySelector("#regEmail").value;
        const password = regForm.querySelector("#regPass").value;

        SastaAPI.register({ username, name, email, password })
          .then((res) => {
            closeModal(modal);
            showToast(`Account created! Welcome, ${res.user.name}! 🎉`);
            regForm.reset();
          })
          .catch((err) => {
            if (errorEl) {
              errorEl.textContent = err.message || "Registration failed. Try a different username.";
              errorEl.hidden = false;
            }
          });
      });
    }
  }

  function setupLogoutHandler() {
    document.querySelectorAll("[data-action-logout]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        SastaAPI.logout().then(() => {
          showToast("Logged out successfully 👋");
          const authModal = document.querySelector("[data-auth-modal]");
          if (authModal) openModal(authModal);
        });
      });
    });
  }

  /* -------------------- Create Post modal -------------------- */

  function setupCreatePostModal() {
    const modal = document.querySelector("[data-create-modal]");
    if (!modal) return;

    const openers = document.querySelectorAll("[data-open-create]");
    const closeBtn = modal.querySelector("[data-modal-close]");
    const cancelBtn = modal.querySelector("[data-create-cancel]");
    const fileInput = modal.querySelector("[data-create-file]");
    const dropzone = modal.querySelector("[data-create-dropzone]");
    const previewWrap = modal.querySelector("[data-create-preview]");
    const previewImg = modal.querySelector("[data-create-preview-img]");
    const captionInput = modal.querySelector("[data-create-caption]");
    const form = modal.querySelector("[data-create-form]");
    const shareBtn = modal.querySelector("[data-create-submit]");
    const changeImageBtn = modal.querySelector("[data-create-change]");

    let selectedImageData = null;

    openers.forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        resetCreateForm();
        SastaInteractions.openModal(modal);
      })
    );

    closeBtn.addEventListener("click", () => SastaInteractions.closeModal(modal));
    cancelBtn.addEventListener("click", () => SastaInteractions.closeModal(modal));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) SastaInteractions.closeModal(modal);
    });

    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    changeImageBtn?.addEventListener("click", () => fileInput.click());

    ["dragenter", "dragover"].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      })
    );
    ["dragleave", "drop"].forEach((evt) =>
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
      })
    );
    dropzone.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) handleFile(file);
    });

    function handleFile(file) {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        selectedImageData = reader.result;
        previewImg.src = selectedImageData;
        previewWrap.hidden = false;
        dropzone.hidden = true;
        updateShareState();
      };
      reader.readAsDataURL(file);
    }

    captionInput.addEventListener("input", updateShareState);

    function updateShareState() {
      shareBtn.disabled = !selectedImageData;
    }

    function resetCreateForm() {
      selectedImageData = null;
      fileInput.value = "";
      previewImg.src = "";
      previewWrap.hidden = true;
      dropzone.hidden = false;
      captionInput.value = "";
      updateShareState();
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!selectedImageData) return;
      shareBtn.disabled = true;
      shareBtn.textContent = "Sharing…";

      SastaAPI.createPost({ image: selectedImageData, caption: captionInput.value.trim() }).then((post) => {
        shareBtn.textContent = "Share";
        SastaInteractions.closeModal(modal);
        resetCreateForm();

        const feed = document.querySelector("[data-feed]");
        if (feed) {
          SastaPosts.prependPost(feed, post);
        } else {
          showToast("Post shared to your profile");
        }
      });
    });
  }

  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove("is-visible");
    void toast.offsetWidth;
    toast.classList.add("is-visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* -------------------- Home page -------------------- */

  function initHomePage() {
    const storiesEl = document.querySelector("[data-stories]");
    const feedEl = document.querySelector("[data-feed]");
    const suggestionsEl = document.querySelector("[data-suggestions]");

    const storyUsernames = ["alexjohn", "sarah.codes", "daniel_ux", "emma.travels", "michael.k", "sophia.arts", "james.builds", "olivia.runs"];

    Promise.all([SastaAPI.getUsers(), SastaAPI.getPosts(), SastaAPI.getCurrentUser()]).then(([users, posts, me]) => {
      if (storiesEl) {
        const storyUsers = [me, ...storyUsernames.map((name) => users.find((u) => u.username === name)).filter(Boolean)];
        SastaUsers.renderStories(storiesEl, storyUsers);
      }
      if (feedEl) SastaPosts.renderPosts(feedEl, posts);
      if (suggestionsEl) SastaUsers.renderSuggestions(suggestionsEl, users);
    });

    setupPostModalIfPresent();
  }

  /* -------------------- Profile page -------------------- */

  function initProfilePage() {
    const params = new URLSearchParams(location.search);
    const userId = params.get("u") || SastaAPI.CURRENT_USER_ID;
    const headerEl = document.querySelector("[data-profile-header]");
    const gridEl = document.querySelector("[data-profile-grid]");
    const nameHeading = document.querySelector("[data-profile-page-title]");

    SastaAPI.getUser(userId).then((user) => {
      if (!user) {
        if (headerEl) headerEl.innerHTML = `<p class="empty-state">This user couldn't be found.</p>`;
        return;
      }
      if (nameHeading) nameHeading.textContent = user.username;
      SastaAPI.getPostsByUser(userId).then((posts) => {
        if (headerEl) SastaUsers.renderProfileHeader(headerEl, user, posts.length);
        if (gridEl) SastaPosts.renderGrid(gridEl, posts, "No posts yet.");
      });
    });

    setupPostModalIfPresent();
  }

  /* -------------------- Explore page -------------------- */

  function initExplorePage() {
    const gridEl = document.querySelector("[data-explore-grid]");
    SastaAPI.getPosts().then((posts) => {
      // Duplicate + shuffle demo posts so the explore grid feels populated,
      // the way a real explore feed pulls from many more accounts than
      // the ones a person follows.
      const padded = posts.concat(posts.map((p) => Object.assign({}, p, { id: p.id + "-x", likes: Math.round(p.likes * (0.6 + Math.random() * 0.8)) })));
      const shuffled = padded
        .map((p) => ({ p, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ p }) => p);
      if (gridEl) SastaPosts.renderGrid(gridEl, shuffled);
    });

    setupPostModalIfPresent();
  }

  /* -------------------- Search page -------------------- */

  function initSearchPage() {
    const input = document.querySelector("[data-search-input]");
    const resultsEl = document.querySelector("[data-search-results]");
    const emptyHint = document.querySelector("[data-search-hint]");
    if (!input || !resultsEl) return;

    SastaAPI.getUsers().then((users) => {
      const run = SastaInteractions.debounce(() => {
        const q = input.value.trim();
        if (!q) {
          resultsEl.innerHTML = "";
          if (emptyHint) emptyHint.hidden = false;
          return;
        }
        if (emptyHint) emptyHint.hidden = true;
        Promise.resolve(SastaAPI.searchUsers(q)).then((results) => {
          SastaUsers.renderSearchResults(resultsEl, results || []);
        });
      }, 150);

      input.addEventListener("input", run);
    });
  }

  /* -------------------- Notifications page -------------------- */

  function initNotificationsPage() {
    const listEl = document.querySelector("[data-notifications]");
    if (!listEl) return;

    const copy = {
      like: (n) => `liked your post`,
      comment: (n) => `commented: “${n.text}”`,
      follow: (n) => `started following you`
    };
    const icon = { like: ICONS.heartFilled, comment: ICONS.comment, follow: ICONS.userFilled };
    const iconClass = { like: "notif-icon--like", comment: "notif-icon--comment", follow: "notif-icon--follow" };

    SastaAPI.getNotifications().then((notifications) => {
      if (!notifications.length) {
        listEl.innerHTML = `<p class="empty-state">No notifications yet.</p>`;
        return;
      }
      listEl.innerHTML = notifications
        .map(
          (n) => `
        <li class="notif-card">
          <a class="notif-card__user" href="profile.html?u=${n.user.id}">
            <span class="avatar"><img src="${n.user.profileImage}" alt="" loading="lazy"></span>
          </a>
          <p class="notif-card__text">
            <a href="profile.html?u=${n.user.id}" class="notif-card__username">${n.user.username}</a>
            ${copy[n.type](n)} <span class="notif-card__time">${n.timeAgo}</span>
          </p>
          <span class="notif-icon ${iconClass[n.type]}" aria-hidden="true">${icon[n.type]}</span>
        </li>`
        )
        .join("");
    });
  }

  /* -------------------- Post detail modal (shared) -------------------- */

  function setupPostModalIfPresent() {
    const modal = document.querySelector("[data-post-modal]");
    if (modal && !modal.dataset.wired) {
      SastaPosts.setupPostModal(modal);
      modal.dataset.wired = "true";
    }
  }
})();
