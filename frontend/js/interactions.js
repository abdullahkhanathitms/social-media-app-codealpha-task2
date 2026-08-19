/* ============================================================
   Sastagram — interactions.js
   Generic, reusable interaction logic: likes, follow/unfollow,
   modal open/close, and small animation helpers. Post- and
   user-specific *rendering* lives in posts.js / users.js; this
   file only handles behaviour that is shared across contexts.
   ============================================================ */

(function (global) {
  "use strict";

  /* -------------------- Like handling -------------------- */

  /**
   * Wires a like button (and its post card) to SastaAPI.toggleLike.
   * `onChange({ liked, likes })` is called after every successful toggle
   * so callers can update counts elsewhere (e.g. a detail modal mirror).
   */
  function wireLikeButton(likeBtn, countEl, postId, initialLiked, onChange) {
    setLikeVisual(likeBtn, initialLiked);
    likeBtn.addEventListener("click", () => {
      SastaAPI.toggleLike(postId).then((result) => {
        if (!result) return;
        setLikeVisual(likeBtn, result.liked, true);
        if (countEl) countEl.textContent = formatCount(result.likes) + (result.likes === 1 ? " like" : " likes");
        if (typeof onChange === "function") onChange(result);
      });
    });
  }

  function setLikeVisual(likeBtn, liked, animate) {
    likeBtn.classList.toggle("is-liked", liked);
    likeBtn.setAttribute("aria-pressed", String(liked));
    likeBtn.innerHTML = liked ? ICONS.heartFilled : ICONS.heart;
    if (animate && liked) {
      likeBtn.classList.remove("pop");
      // Force reflow so the animation can restart on repeated clicks.
      void likeBtn.offsetWidth;
      likeBtn.classList.add("pop");
    }
  }

  /**
   * Double-click / double-tap on a post's media likes it (Instagram-style),
   * showing a large heart burst overlay. Does nothing if already liked.
   */
  function wireDoubleTapLike(mediaEl, likeBtn, postId, onChange) {
    mediaEl.addEventListener("dblclick", () => {
      const wasLiked = SastaAPI.isLiked(postId);
      burstHeart(mediaEl);
      if (wasLiked) return; // don't unlike on double click, matches IG behaviour
      likeBtn.click();
    });
  }

  function burstHeart(mediaEl) {
    let burst = mediaEl.querySelector(".like-burst");
    if (!burst) {
      burst = document.createElement("span");
      burst.className = "like-burst";
      burst.setAttribute("aria-hidden", "true");
      burst.innerHTML = ICONS.heartFilled;
      mediaEl.appendChild(burst);
    }
    burst.classList.remove("play");
    void burst.offsetWidth;
    burst.classList.add("play");
  }

  /* -------------------- Follow handling -------------------- */

  function wireFollowButton(btn, userId, onChange) {
    if (userId === SastaAPI.CURRENT_USER_ID) {
      btn.remove();
      return;
    }
    renderFollowState(btn, SastaAPI.isFollowing(userId));

    function handleFollowChange(e) {
      if (e.detail && e.detail.userId === userId) {
        renderFollowState(btn, e.detail.following);
        if (typeof onChange === "function") onChange(e.detail);
      }
    }
    window.addEventListener("sastagram:followChange", handleFollowChange);

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.disabled = true;
      SastaAPI.toggleFollow(userId).then((result) => {
        btn.disabled = false;
        if (!result) return;
        renderFollowState(btn, result.following);
        if (typeof onChange === "function") onChange(result);
      });
    });
  }

  function renderFollowState(btn, following) {
    if (!btn) return;
    btn.textContent = following ? "Following" : "Follow";
    btn.classList.toggle("btn--following", Boolean(following));
    btn.classList.toggle("btn--follow", !following);
    btn.setAttribute("aria-pressed", String(Boolean(following)));
  }

  /* -------------------- Modal helpers -------------------- */

  let lastFocusedEl = null;

  function openModal(modal) {
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => modal.classList.add("is-open"));
    const focusable = modal.querySelector("[data-autofocus]") || modal.querySelector("button, input, textarea, a");
    if (focusable) focusable.focus();

    function onKeydown(e) {
      if (e.key === "Escape") closeModal(modal);
      if (e.key === "Tab") trapFocus(e, modal);
    }
    modal._onKeydown = onKeydown;
    document.addEventListener("keydown", onKeydown);
  }

  function closeModal(modal) {
    modal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (modal._onKeydown) document.removeEventListener("keydown", modal._onKeydown);
    setTimeout(() => {
      modal.hidden = true;
    }, 180);
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function trapFocus(e, modal) {
    const focusables = modal.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* -------------------- Small utilities -------------------- */

  function formatCount(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "K";
    return String(n);
  }

  function debounce(fn, wait) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  global.SastaInteractions = {
    wireLikeButton,
    wireDoubleTapLike,
    burstHeart,
    wireFollowButton,
    renderFollowState,
    openModal,
    closeModal,
    formatCount,
    debounce
  };
})(window);
