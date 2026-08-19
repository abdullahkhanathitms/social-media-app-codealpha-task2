/* ============================================================
   Sastagram — users.js
   Rendering functions for anything user-shaped: stories rail,
   suggested-users panel, search results, and the profile header.
   ============================================================ */

(function (global) {
  "use strict";

  const { wireFollowButton, formatCount } = SastaInteractions;

  function verifiedBadge(user) {
    return user.verified ? `<span class="badge-verified" title="Verified" aria-label="Verified">${ICONS.verified}</span>` : "";
  }

  /* -------------------- Stories rail -------------------- */

  function renderStories(container, users) {
    container.innerHTML = users
      .map(
        (u) => `
      <li class="story">
        <button class="story__ring" data-story-user="${u.id}" aria-label="View ${u.username}'s story">
          <span class="avatar avatar--ring"><img src="${u.profileImage}" alt="" loading="lazy"></span>
        </button>
        <span class="story__name">${u.id === SastaAPI.CURRENT_USER_ID ? "Your story" : u.username}</span>
      </li>`
      )
      .join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-story-user]");
      if (!btn) return;
      btn.classList.add("story__ring--seen");
    });
  }

  /* -------------------- Suggested users (desktop right rail) -------------------- */

  function renderSuggestions(container, users) {
    const suggestions = users.filter((u) => u.id !== SastaAPI.CURRENT_USER_ID && !SastaAPI.isFollowing(u.id)).slice(0, 5);

    container.innerHTML = suggestions
      .map(
        (u) => `
      <li class="suggestion" data-user-id="${u.id}">
        <a href="profile.html?u=${u.id}" class="suggestion__link">
          <span class="avatar"><img src="${u.profileImage}" alt="" loading="lazy"></span>
          <span class="suggestion__meta">
            <span class="suggestion__username">${u.username}</span>
            <span class="suggestion__sub">Suggested for you</span>
          </span>
        </a>
        <button class="btn btn--follow btn--small" type="button">Follow</button>
      </li>`
      )
      .join("");

    container.querySelectorAll(".suggestion").forEach((row) => {
      const id = row.dataset.userId;
      const btn = row.querySelector("button");
      wireFollowButton(btn, id, () => {
        row.classList.add("suggestion--fading");
        setTimeout(() => row.remove(), 260);
      });
    });
  }

  /* -------------------- Search results -------------------- */

  function userResultRow(u) {
    return `
      <li class="user-row" data-user-id="${u.id}">
        <a href="profile.html?u=${u.id}" class="user-row__link">
          <span class="avatar avatar--lg"><img src="${u.profileImage}" alt="" loading="lazy"></span>
          <span class="user-row__meta">
            <span class="user-row__username">${u.username} ${verifiedBadge(u)}</span>
            <span class="user-row__name">${u.name}</span>
          </span>
        </a>
        ${u.id === SastaAPI.CURRENT_USER_ID ? "" : `<button class="btn btn--follow btn--small" type="button">Follow</button>`}
      </li>`;
  }

  function renderSearchResults(container, results) {
    if (!results.length) {
      container.innerHTML = `<p class="empty-state">No results found.</p>`;
      return;
    }
    container.innerHTML = results.map(userResultRow).join("");
    container.querySelectorAll(".user-row").forEach((row) => {
      const id = row.dataset.userId;
      const btn = row.querySelector("button");
      if (btn) wireFollowButton(btn, id);
    });
  }

  function renderAllUsersList(container, users) {
    const list = users.filter((u) => u.id !== SastaAPI.CURRENT_USER_ID);
    container.innerHTML = list.map(userResultRow).join("");
    container.querySelectorAll(".user-row").forEach((row) => {
      const id = row.dataset.userId;
      const btn = row.querySelector("button");
      if (btn) wireFollowButton(btn, id);
    });
  }

  /* -------------------- Profile header -------------------- */

  function renderProfileHeader(container, user, postCount) {
    const isCurrent = user.id === SastaAPI.CURRENT_USER_ID;
    container.innerHTML = `
      <div class="profile-header__avatar">
        <span class="avatar avatar--xl ${isCurrent ? "avatar--ring" : ""}"><img src="${user.profileImage}" alt="${user.username}'s profile picture"></span>
      </div>
      <div class="profile-header__body">
        <div class="profile-header__top">
          <h1 class="profile-header__username">${user.username} ${verifiedBadge(user)}</h1>
          ${
            isCurrent
              ? `<button class="btn btn--ghost" id="editProfileBtn" type="button">Edit profile</button>`
              : `<button class="btn btn--follow" id="profileFollowBtn" type="button"></button>`
          }
        </div>
        <dl class="profile-header__stats" aria-label="Profile statistics">
          <div><dt>Posts</dt><dd id="statPosts">${postCount}</dd></div>
          <div><dt>Followers</dt><dd id="statFollowers">${formatCount(user.followers)}</dd></div>
          <div><dt>Following</dt><dd id="statFollowing">${formatCount(user.following)}</dd></div>
        </dl>
        <div class="profile-header__bio">
          <p class="profile-header__name">${user.name}</p>
          <p>${user.bio || ""}</p>
          ${user.website ? `<a class="profile-header__website" href="#" onclick="return false">${user.website}</a>` : ""}
        </div>
      </div>
    `;

    if (!isCurrent) {
      const btn = container.querySelector("#profileFollowBtn");
      wireFollowButton(btn, user.id, (result) => {
        const followersEl = container.querySelector("#statFollowers");
        followersEl.textContent = formatCount(result.followers);
      });
    } else {
      const editBtn = container.querySelector("#editProfileBtn");
      editBtn.addEventListener("click", () => {
        editBtn.textContent = "Saved ✓";
        editBtn.disabled = true;
        setTimeout(() => {
          editBtn.textContent = "Edit profile";
          editBtn.disabled = false;
        }, 1400);
      });
    }
  }

  global.SastaUsers = {
    renderStories,
    renderSuggestions,
    renderSearchResults,
    renderAllUsersList,
    renderProfileHeader,
    verifiedBadge
  };
})(window);
