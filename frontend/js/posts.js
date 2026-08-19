/* ============================================================
   Sastagram — posts.js
   Everything that turns a post object into DOM: feed cards,
   the explore/profile grids, and the shared post detail modal.
   ============================================================ */

(function (global) {
  "use strict";

  const { wireLikeButton, wireDoubleTapLike, formatCount } = SastaInteractions;

  /* -------------------- Feed post card -------------------- */

  function postCardTemplate(post) {
    const u = post.user;
    return `
      <article class="post-card" data-post-id="${post.id}">
        <header class="post-card__header">
          <a href="profile.html?u=${u.id}" class="post-card__user">
            <span class="avatar avatar--ring"><img src="${u.profileImage}" alt="" loading="lazy"></span>
            <span class="post-card__user-meta">
              <span class="post-card__username">${u.username} ${SastaUsers.verifiedBadge(u)}</span>
              <span class="post-card__time">${post.timeAgo}</span>
            </span>
          </a>
          <button class="icon-btn post-card__menu" type="button" aria-label="More options">${ICONS.more}</button>
        </header>

        <div class="post-card__media" data-media>
          <img src="${post.image}" alt="Post by ${u.username}: ${escapeAttr(post.caption)}" loading="lazy">
        </div>

        <div class="post-card__actions">
          <div class="post-card__actions-left">
            <button class="icon-btn like-btn" type="button" aria-pressed="false" aria-label="Like">${ICONS.heart}</button>
            <button class="icon-btn comment-btn" type="button" aria-label="Comment">${ICONS.comment}</button>
            <button class="icon-btn share-btn" type="button" aria-label="Share">${ICONS.share}</button>
          </div>
          <button class="icon-btn save-btn" type="button" aria-pressed="false" aria-label="Save post">${ICONS.bookmark}</button>
        </div>

        <p class="post-card__likes" data-likes-count>${formatCount(post.likes)} ${post.likes === 1 ? "like" : "likes"}</p>

        ${post.caption ? `<p class="post-card__caption"><span class="post-card__username">${u.username}</span> ${escapeHtml(post.caption)}</p>` : ""}

        <button class="post-card__view-comments" type="button" hidden data-view-all></button>
        <ul class="post-card__comments" data-comment-list></ul>

        <form class="post-card__comment-form" data-comment-form>
          <input type="text" placeholder="Add a comment..." aria-label="Add a comment" maxlength="220" />
          <button type="submit" disabled>Post</button>
        </form>
      </article>`;
  }

  function mountPostCard(el, post) {
    const likeBtn = el.querySelector(".like-btn");
    const likesCountEl = el.querySelector("[data-likes-count]");
    const media = el.querySelector("[data-media]");
    const commentBtn = el.querySelector(".comment-btn");
    const commentForm = el.querySelector("[data-comment-form]");
    const commentList = el.querySelector("[data-comment-list]");
    const viewAllBtn = el.querySelector("[data-view-all]");

    wireLikeButton(likeBtn, likesCountEl, post.id, post.liked);
    wireDoubleTapLike(media, likeBtn, post.id);

    SastaComments.renderCommentPreview(post, { viewAllBtn, listEl: commentList, countEl: null });
    SastaComments.wireCommentForm(commentForm, post.id, commentList, null);

    commentBtn.addEventListener("click", () => {
      commentForm.querySelector("input").focus();
    });

    el.querySelector(".post-card__user")?.setAttribute("data-user-link", post.userId);

    // Opens the full post detail modal when the media itself (not a
    // double-click-to-like) is clicked with a modifier-free single click.
    media.addEventListener("click", () => {
      if (typeof global.openPostModal === "function") global.openPostModal(post.id);
    });
  }

  function renderPosts(container, posts) {
    container.innerHTML = posts.map(postCardTemplate).join("");
    posts.forEach((post) => {
      const el = container.querySelector(`[data-post-id="${post.id}"]`);
      if (el) mountPostCard(el, post);
    });
  }

  function prependPost(container, post) {
    container.insertAdjacentHTML("afterbegin", postCardTemplate(post));
    const el = container.querySelector(`[data-post-id="${post.id}"]`);
    el.classList.add("post-card--new");
    mountPostCard(el, post);
  }

  /* -------------------- Grid (explore / profile) -------------------- */

  function gridTemplate(post) {
    return `
      <button class="grid-item" type="button" data-post-id="${post.id}" aria-label="Open post by ${post.user.username}">
        <img src="${post.image}" alt="" loading="lazy">
        <span class="grid-item__overlay">
          <span>${ICONS.heartFilled} ${formatCount(post.likes)}</span>
          <span>${ICONS.comment} ${post.commentCount}</span>
        </span>
      </button>`;
  }

  function renderGrid(container, posts, emptyMessage) {
    if (!posts.length) {
      container.innerHTML = `<p class="empty-state">${emptyMessage || "No posts yet."}</p>`;
      return;
    }
    container.innerHTML = posts.map(gridTemplate).join("");
    container.querySelectorAll(".grid-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof global.openPostModal === "function") global.openPostModal(btn.dataset.postId);
      });
    });
  }

  /* -------------------- Post detail modal -------------------- */

  function setupPostModal(modalEl) {
    const img = modalEl.querySelector("[data-modal-image]");
    const avatar = modalEl.querySelector("[data-modal-avatar]");
    const username = modalEl.querySelector("[data-modal-username]");
    const time = modalEl.querySelector("[data-modal-time]");
    const captionUser = modalEl.querySelector("[data-modal-caption-user]");
    const captionText = modalEl.querySelector("[data-modal-caption-text]");
    const commentList = modalEl.querySelector("[data-modal-comments]");
    const likeBtn = modalEl.querySelector("[data-modal-like]");
    const likesCount = modalEl.querySelector("[data-modal-likes-count]");
    const commentCount = modalEl.querySelector("[data-modal-comment-count]");
    const commentForm = modalEl.querySelector("[data-modal-comment-form]");
    const closeBtn = modalEl.querySelector("[data-modal-close]");

    closeBtn.addEventListener("click", () => SastaInteractions.closeModal(modalEl));
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) SastaInteractions.closeModal(modalEl);
    });

    global.openPostModal = function (postId) {
      SastaAPI.getPost(postId).then((post) => {
        if (!post) return;
        const u = post.user;
        img.src = post.image;
        img.alt = `Post by ${u.username}`;
        avatar.src = u.profileImage;
        username.innerHTML = `${u.username} ${SastaUsers.verifiedBadge(u)}`;
        username.closest("a")?.setAttribute("href", `profile.html?u=${u.id}`);
        time.textContent = post.timeAgo;
        captionUser.textContent = u.username;
        captionText.textContent = post.caption;
        likesCount.textContent = `${formatCount(post.likes)} ${post.likes === 1 ? "like" : "likes"}`;

        wireLikeButton(likeBtn, likesCount, post.id, post.liked);
        commentForm.dataset.postId = post.id;
        commentForm.replaceWith(commentForm.cloneNode(true)); // clear stale listeners
        const freshForm = modalEl.querySelector("[data-modal-comment-form]");

        SastaComments.renderFullComments(post.id, commentList, commentCount);
        SastaComments.wireCommentForm(freshForm, post.id, commentList, commentCount);

        SastaInteractions.openModal(modalEl);
      });
    };
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str || "";
    return div.innerHTML;
  }
  function escapeAttr(str) {
    return (str || "").replace(/"/g, "&quot;");
  }

  global.SastaPosts = {
    renderPosts,
    prependPost,
    renderGrid,
    setupPostModal
  };
})(window);
