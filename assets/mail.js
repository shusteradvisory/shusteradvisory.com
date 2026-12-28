// Phones open their mail app from the link. A computer with no mail app does nothing on mailto, so offer choices there.
{
  const box = document.querySelector(".mail"), $ = c => box.querySelector(c), copy = $(".copy");
  const links = [...document.querySelectorAll('a[href^="mailto:"]')];
  const url = new URL(links[0].href), to = url.pathname, q = new URLSearchParams(url.search);
  const subject = encodeURIComponent(q.get("subject")), body = encodeURIComponent(q.get("body"));
  $(".gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
  $(".outlook").href = `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${subject}&body=${body}`;
  $(".app").href = links[0].href;
  if (box.showModal && matchMedia("(hover: hover) and (pointer: fine)").matches)
    links.forEach(a => a.addEventListener("click", e => { e.preventDefault(); copy.textContent = "Copy"; box.showModal(); }));
  $(".shut").addEventListener("click", () => box.close());
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(to); copy.textContent = "Copied"; }
    catch { getSelection().selectAllChildren($(".email")); copy.textContent = "Press Ctrl+C"; }
  });
}
