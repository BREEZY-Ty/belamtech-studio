// Belamtech Studio free tools — client-side helpers.
const $ = (id) => document.getElementById(id);
const waForm = $("wa-form");
if (waForm) waForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = $("wa-phone").value.replace(/[\\s()+.-]/g, "");
  const message = $("wa-message").value.trim();
  const out = $("wa-result");
  if (!/^\\d{8,15}$/.test(phone)) { out.textContent = "Enter 8–15 digits, including your country code. Example: 212612345678"; return; }
  const url = `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  out.innerHTML = `<strong>Your WhatsApp link:</strong><br><a href="${url}" target="_blank" rel="noopener">${url}</a>`;
  const copy = document.createElement("button"); copy.className = "tool-action"; copy.type = "button"; copy.textContent = "Copy link";
  copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(url); copy.textContent = "Copied!"; } catch { copy.textContent = "Copy unavailable — select the link above."; } });
  out.appendChild(document.createElement("br")); out.appendChild(copy);
});
const seoForm = $("seo-form");
if (seoForm) seoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("seo-title").value.trim(), desc = $("seo-description").value.trim();
  const h1 = $("seo-h1").value.trim(), canonical = $("seo-canonical").value.trim();
  const checks = [
    [title.length >= 30 && title.length <= 60, `Title length: ${title.length} characters (aim for about 30–60).`],
    [desc.length >= 70 && desc.length <= 160, `Meta description: ${desc.length} characters (aim for about 70–160).`],
    [!!h1, h1 ? "Main H1 heading is provided." : "Add one clear main H1 heading."],
    [/^https?:\\/\\//i.test(canonical), canonical ? "Canonical URL looks like an absolute URL." : "Add a canonical URL if this page should have a preferred address."]
  ];
  $("seo-result").innerHTML = `<strong>On-page checklist</strong><div class="seo-checklist">${checks.map(([ok,msg])=>`<div class="seo-check ${ok?"good":"warn"}">${ok?"✓":"•"} ${msg}</div>`).join("")}</div><p class="tool-muted">These are basic checks only. Search visibility also depends on content quality, crawlability, performance and other factors.</p>`;
});
const qrForm = $("qr-form");
if (qrForm) qrForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = $("qr-text").value.trim();
  const out = $("qr-output"); out.innerHTML = "";
  if (!value) return;
  const img = document.createElement("img"); img.alt = "Generated QR code";
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(value)}`;
  img.loading = "lazy"; out.appendChild(img);
  const link = document.createElement("a"); link.className = "tool-action"; link.textContent = "Open QR image"; link.href = img.src; link.target="_blank"; link.rel="noopener"; out.appendChild(link);
  const note = document.createElement("span"); note.className="tool-muted"; note.textContent="If the QR image does not appear, check your internet connection or try again."; out.appendChild(note);
});
const costForm = $("cost-form");
if (costForm) costForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const base = Number($("cost-type").value), pages = Math.max(1,Math.min(50,Number($("cost-pages").value)||1)), extra = Number($("cost-extra").value);
  const total = base + Math.max(0,pages-1)*45 + extra;
  $("cost-result").innerHTML = `<div>Indicative starting estimate</div><div class="cost-total">$${total.toLocaleString("en-US")} USD</div><div class="tool-muted">Estimate = selected website type + $45 per additional page after the first + selected feature allowance.</div><p><a href="mailto:info@belamtech.dev?subject=${encodeURIComponent("Website project estimate request")}&body=${encodeURIComponent("Hello Belamtech Studio,\n\nI'd like to discuss a website project. The online estimate showed approximately $"+total+" USD.\nPlease contact me to discuss the requirements.")}">Discuss this estimate with Belamtech ↗</a></p>`;
});
