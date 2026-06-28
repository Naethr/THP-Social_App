import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const pageVisitCountAtom = atom(0);
const lastVisitedPathnameAtom = atom(null);

export const postCreationCountsAtom = atomWithStorage(
  "pwa-post-creation-counts",
  {},
  undefined,
  { getOnInit: true }
);

export const deferredInstallPromptAtom = atom(null);
export const isPwaInstalledAtom = atom(
  typeof window !== "undefined"
    && (
      window.matchMedia("(display-mode: standalone)").matches
      || window.navigator.standalone === true
    )
);
export const installNotificationRequestedAtom = atom(false);

export const isInstallPromptAvailableAtom = atom(
  (get) => Boolean(get(deferredInstallPromptAtom))
);

export const isPwaNotificationVisibleAtom = atom(
  (get) =>
    get(installNotificationRequestedAtom)
    && get(isInstallPromptAvailableAtom)
    && !get(isPwaInstalledAtom)
);

export const shouldRequestInstallAfterPage = (count) =>
  count >= 3 && (count - 3) % 2 === 0;

export const shouldRequestInstallAfterPost = (count) =>
  count > 0 && count % 4 === 0;

export const recordPageVisitAtom = atom(null, (get, set, pathname) => {
  if (!pathname || get(lastVisitedPathnameAtom) === pathname) {
    return;
  }

  set(lastVisitedPathnameAtom, pathname);
  const nextCount = get(pageVisitCountAtom) + 1;
  set(pageVisitCountAtom, nextCount);

  if (shouldRequestInstallAfterPage(nextCount)) {
    set(installNotificationRequestedAtom, true);
  }
});

export const recordPostCreationAtom = atom(null, (get, set, userId) => {
  if (userId === null || userId === undefined) {
    return;
  }

  const key = String(userId);
  const counts = get(postCreationCountsAtom);
  const nextCount = (counts[key] || 0) + 1;

  set(postCreationCountsAtom, {
    ...counts,
    [key]: nextCount
  });

  if (shouldRequestInstallAfterPost(nextCount)) {
    set(installNotificationRequestedAtom, true);
  }
});
