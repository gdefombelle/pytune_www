const pageKeys: Record<string, string> = {
  "/": "home",
  "/discover": "discover",
  "/apps": "apps",
  "/about": "about",
  "/how-it-works": "how-it-works",
  "/plans": "plans",
  "/plan-indy": "plan-indy",
  "/plan-pro": "plan-pro",
  "/plan-enterprise": "plan-enterprise",
  "/plan-faith": "plan-faith",
  "/for/piano-owners": "for-piano-owners",
  "/for/technicians-workshops": "for-technicians-workshops",
  "/for/restorer-sellers": "for-restorer-sellers",
  "/for/manufacturers": "for-manufacturers",
  "/for/churches-community": "for-churches-community",
  "/for/schools": "for-schools",
  "/for/investors": "for-investors",
  "/contacts/community": "contacts-community",
  "/contacts/enterprise": "contacts-enterprise",
  "/contacts/investor": "contacts-investor",
  "/legal": "legal",
  "/privacy": "privacy",
  "/terms": "terms"
};

export function publicPageKey(path: string) {
  return 'seo.' + (pageKeys[path] ?? 'home');
}
