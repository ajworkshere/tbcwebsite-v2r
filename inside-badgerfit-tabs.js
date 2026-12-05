const tabList = document.querySelector(".tour-jump [role='tablist']");

if (tabList) {
  const tabs = Array.from(tabList.querySelectorAll("[role='tab']"));
  const panels = tabs.map((tab) =>
    document.getElementById(tab.getAttribute("aria-controls"))
  );

  const activateTab = (selectedTab) => {
    tabs.forEach((tab, index) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      panels[index].hidden = !isSelected;
    });
  };

  const initialTab =
    tabs.find((tab) => tab.hash === window.location.hash) || tabs[0];
  if (initialTab) activateTab(initialTab);

  tabList.addEventListener("click", (event) => {
    const tab = event.target.closest("[role='tab']");
    if (tab && tabs.includes(tab)) activateTab(tab);
  });

  tabList.addEventListener("keydown", (event) => {
    const currentIndex = tabs.indexOf(event.target);
    if (currentIndex === -1) return;

    let nextIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }
  });

  window.addEventListener("hashchange", () => {
    const matchingTab = tabs.find((tab) => tab.hash === window.location.hash);
    if (matchingTab) activateTab(matchingTab);
  });
}
