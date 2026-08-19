/* ============================================================
   Sastagram — comments.js
   Rendering and submission logic for post comments. Works the
   same whether it's mounted inside a feed card or the post
   detail modal — callers just pass in the container/postId.
   ============================================================ */

(function (global) {
  "use strict";

  function commentItem(c) {
    return `
      <li class="comment">
        <span class="avatar avatar--sm"><img src="${c.user.profileImage}" alt="" loading="lazy"></span>
        <p class="comment__body">
          <span class="comment__username">${c.user.username}</span>
          <span class="comment__text">${escapeHtml(c.text)}</span>
        </p>
      </li>`;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /**
   * Renders a small comment preview (last 2 comments) plus a
   * "View all comments" trigger that expands the full thread.
   */
  function renderCommentPreview(post, elements) {
    const { viewAllBtn, listEl, countEl } = elements;

    SastaAPI.getComments(post.id).then((comments) => {
      updateCount(countEl, comments.length);
      const preview = comments.slice(-2);
      listEl.innerHTML = preview.map(commentItem).join("");

      if (comments.length > 2) {
        viewAllBtn.hidden = false;
        viewAllBtn.textContent = `View all ${comments.length} comments`;
        viewAllBtn.addEventListener(
          "click",
          () => {
            listEl.innerHTML = comments.map(commentItem).join("");
            viewAllBtn.hidden = true;
          },
          { once: true }
        );
      } else {
        viewAllBtn.hidden = true;
      }
    });
  }

  /** Renders the complete comment thread (used by the post detail modal). */
  function renderFullComments(postId, listEl, countEl) {
    return SastaAPI.getComments(postId).then((comments) => {
      listEl.innerHTML = comments.length
        ? comments.map(commentItem).join("")
        : `<li class="empty-state">No comments yet. Start the conversation.</li>`;
      updateCount(countEl, comments.length);
      return comments;
    });
  }

  function updateCount(countEl, count) {
    if (!countEl) return;
    countEl.textContent = count;
  }

  /**
   * Wires a comment form: on submit, posts through SastaAPI,
   * appends the new comment to `listEl`, clears the input, and
   * bumps whatever count element is passed in.
   */
  function wireCommentForm(form, postId, listEl, countEl, onAdd) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input, textarea");
      const text = input.value.trim();
      if (!text) return;
      const submitBtn = form.querySelector("button");
      submitBtn.disabled = true;

      SastaAPI.addComment(postId, text).then((comment) => {
        input.value = "";
        submitBtn.disabled = true;
        toggleSubmitState(form);
        if (listEl) {
          const emptyState = listEl.querySelector(".empty-state");
          if (emptyState) emptyState.remove();
          listEl.insertAdjacentHTML("beforeend", commentItem(comment));
          listEl.parentElement && (listEl.parentElement.scrollTop = listEl.parentElement.scrollHeight);
        }
        if (countEl) countEl.textContent = String(Number(countEl.textContent || 0) + 1);
        if (typeof onAdd === "function") onAdd(comment);
      });
    });

    const input = form.querySelector("input, textarea");
    toggleSubmitState(form);
    input.addEventListener("input", () => toggleSubmitState(form));
  }

  function toggleSubmitState(form) {
    const input = form.querySelector("input, textarea");
    const btn = form.querySelector("button");
    btn.disabled = input.value.trim().length === 0;
  }

  global.SastaComments = {
    renderCommentPreview,
    renderFullComments,
    wireCommentForm,
    commentItem
  };
})(window);
