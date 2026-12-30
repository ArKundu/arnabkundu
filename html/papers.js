/* Put this file next to index.html. Load it once per page with "defer".
   The only place to change the section or order of a paper is the list below.
   Keep the IDs fixed. Each ID must match one <li class="paper" id="...">. */
(() => {
  const groups = {
    publications: ["connectivity", "gersten", "tilting"],
    preprints: ["isotropic", "beilinson", "reductification", "compactification", "purity"],
    /*projects: ["milnor", "vorst-perfectoid"]*/
  };

  // Give the thesis a permanent zero. Notes have no numbers.
  const numbers = new Map([["thesis-0", 0]]);
  for (const ids of Object.values(groups)) {
    for (const id of ids) {
      if (numbers.has(id)) {
        console.error("Duplicate paper ID in papers.js:", id);
        return;
      }
      numbers.set(id, numbers.size);
    }
  }

  // On Research, put the original entries in the order above. Keep the HTML
  // intact if it and the list disagree, so no paper is ever silently hidden.
  const research = document.querySelector("[data-paper-list]");
  if (research) {
    const rows = new Map();
    const lists = new Map();
    for (const section of Object.keys(groups)) {
      const list = research.querySelector("#" + section + " > ul");
      if (!list) {
        console.error("Missing research list:", section);
        return;
      }
      lists.set(section, list);
      for (const row of list.querySelectorAll("li.paper")) {
        if (!row.id || row.id === "thesis-0" || rows.has(row.id) || !numbers.has(row.id)) {
          console.error("Check the paper ID in Research.html and papers.js:", row);
          return;
        }
        rows.set(row.id, row);
      }
    }
    for (const id of numbers.keys()) {
      if (id !== "thesis-0" && !rows.has(id)) {
        console.error("Missing paper in Research.html:", id);
        return;
      }
    }
    for (const [section, ids] of Object.entries(groups)) {
      const list = lists.get(section);
      for (const id of ids) {
        const row = rows.get(id);
        list.appendChild(row);
        const label = row.querySelector(".num");
        if (label) label.textContent = "[" + numbers.get(id) + "]";
      }
      const count = document.querySelector('.sections a[href="#' + section + '"] .count');
      if (count) count.textContent = ids.length;
    }
  }

  // On every page, use the fragment of a marked link or an explicit ID.
  // Never rewrite href, change external links, or replace unmarked numbers.
  for (const ref of document.querySelectorAll("[data-paper-ref]")) {
    const id = ref.dataset.paperRef || (ref.hash || "").slice(1);
    if (numbers.has(id)) {
      ref.textContent = "[" + numbers.get(id) + "]";
    } else {
      console.warn("Unknown paper reference:", id, ref);
    }
  }

  // Keep each collaborator's references in increasing order.
  for (const group of document.querySelectorAll("[data-paper-refs]")) {
    const links = Array.from(group.querySelectorAll("a[data-paper-ref]"));
    const number = link => numbers.get(link.dataset.paperRef || link.hash.slice(1));
    if (links.length && links.every(link => number(link) !== undefined)) {
      links.sort((a, b) => number(a) - number(b));
      group.textContent = "";
      links.forEach((link, index) => {
        if (index) group.appendChild(document.createTextNode(" "));
        group.appendChild(link);
      });
    }
  }
})();
