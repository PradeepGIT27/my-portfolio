import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getFirestore, collection, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const cleanStr = (v) => (typeof v === "string" ? v.trim() : "");

function inferLinkLabel(url) {
  const lower = url.toLowerCase();
  if (lower.includes("github.com")) return "GitHub";
  if (lower.includes("linkedin.com")) return "LinkedIn";
  if (lower.includes("twitter.com") || lower.includes("x.com")) return "X";
  if (lower.includes("play.google.com")) return "Google Play";
  if (lower.includes("apps.apple.com")) return "App Store";
  if (lower.includes("pub.dev")) return "pub.dev";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Link";
  }
}

function normalizeSkills(raw) {
  if (!Array.isArray(raw)) return null;
  const list = raw
    .map((item) => {
      if (typeof item === "string") {
        const name = item.trim();
        return name ? { name, image: "" } : null;
      }
      if (item && typeof item === "object") {
        const name = cleanStr(item.name || item.title || item.label);
        const image = cleanStr(item.image || item.icon || item.image_url);
        return name ? { name, image } : null;
      }
      return null;
    })
    .filter(Boolean);
  return list.length ? list : null;
}

function normalizeProjects(raw) {
  if (!Array.isArray(raw)) return null;
  const list = raw
    .map((p) => {
      if (!p || typeof p !== "object") return null;
      const name = cleanStr(p.name || p.title);
      if (!name) return null;
      return {
        name,
        over_view: cleanStr(p.over_view || p.overview || p.description),
        project_impact: cleanStr(p.project_impact || p.impact),
        tech: cleanStr(p.tech || p.stack),
        play_store: cleanStr(p.play_store || p.playStore),
        app_store: cleanStr(p.app_store || p.appStore),
        image_url: cleanStr(p.image_url || p.imageUrl || p.image),
        link: cleanStr(p.link || p.url)
      };
    })
    .filter(Boolean);
  return list.length ? list : null;
}

function normalizeExperience(raw) {
  if (!Array.isArray(raw)) return null;
  const list = raw
    .map((e) => {
      if (!e || typeof e !== "object") return null;
      const role = cleanStr(e.role || e.designation || e.title || e.position);
      const company = cleanStr(e.company || e.organization || e.employer);
      const period = cleanStr(e.period || e.duration || e.dates);
      const location = cleanStr(e.location);
      if (!role && !company) return null;
      return { role, company, period, location };
    })
    .filter(Boolean);
  return list.length ? list : null;
}

function normalizeEducation(raw) {
  if (!Array.isArray(raw)) return null;
  const list = raw
    .map((e) => {
      if (!e || typeof e !== "object") return null;
      const degree = cleanStr(e.degree || e.course || e.title);
      const school = cleanStr(e.school || e.college || e.university || e.institution);
      const period = cleanStr(e.period || e.year || e.duration);
      if (!degree && !school) return null;
      return { degree, school, period: period || "Graduated" };
    })
    .filter(Boolean);
  return list.length ? list : null;
}

function normalizeContactLinks(raw) {
  if (!Array.isArray(raw)) return null;
  const list = raw
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const url = cleanStr(item.url || item.link);
      if (!url) return null;
      const image = cleanStr(item.image || item.icon);
      const label = cleanStr(item.label || item.name) || inferLinkLabel(url);
      return { label, url, image };
    })
    .filter(Boolean);
  return list.length ? list : null;
}

function sortDocsByOrder(snapshot) {
  return snapshot.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => Number(a.order ?? 999) - Number(b.order ?? 999));
}

function initFirebasePortfolio() {
  const base = window.CONFIG;
  if (!base || !base.firebase) return;

  const app = initializeApp(base.firebase);
  try {
    getAnalytics(app);
  } catch (err) {
    console.warn("Firebase Analytics skipped:", err);
  }

  const db = getFirestore(app);
  const cols = base.firebase.collections || {};
  const profileCol = cols.profile || "profile";
  const profileDocId = cols.profileDoc || "main";

  const state = {
    profile: null,
    skills: null,
    projects: null,
    experience: null,
    education: null
  };

  function emitMerged() {
    if (typeof window.updatePortfolioContent !== "function") return;
    const p = state.profile || {};

    const firstName = cleanStr(p.firstName || p.first_name) || base.firstName;
    const hasExplicitLast = typeof (p.lastName ?? p.last_name) === "string";
    const lastName = hasExplicitLast ? cleanStr(p.lastName ?? p.last_name) : base.lastName;
    const fullName = cleanStr(p.name) || [firstName, lastName].filter(Boolean).join(" ") || base.name;
    const stats = Array.isArray(p.stats) && p.stats.length ? p.stats : base.about.stats;

    const merged = {
      ...base,
      brand: cleanStr(p.brand) || base.brand,
      greeting: cleanStr(p.greeting) || base.greeting,
      firstName,
      lastName,
      name: fullName,
      role: cleanStr(p.designation || p.role) || base.role,
      status: cleanStr(p.status) || base.status,
      playStoreImage: cleanStr(p.playStoreImage || p.play_store_image) || base.playStoreImage,
      appStoreImage: cleanStr(p.appStoreImage || p.app_store_image) || base.appStoreImage,
      about: {
        ...base.about,
        eyebrow: cleanStr(p.aboutEyebrow) || base.about.eyebrow,
        title: cleanStr(p.aboutTitle) || base.about.title,
        bio: cleanStr(p.summary || p.bio) || base.about.bio,
        stats
      },
      skillsEyebrow: cleanStr(p.skillsEyebrow) || base.skillsEyebrow,
      skillsTitle: cleanStr(p.skillsTitle) || base.skillsTitle,
      skills: normalizeSkills(state.skills) || base.skills,
      workEyebrow: cleanStr(p.projectsEyebrow) || base.workEyebrow,
      projects: normalizeProjects(state.projects) || base.projects,
      resume: {
        ...base.resume,
        eyebrow: cleanStr(p.resumeEyebrow) || base.resume.eyebrow,
        file: cleanStr(p.resumeUrl || p.resume_url) || base.resume.file,
        experience: normalizeExperience(state.experience) || base.resume.experience,
        education: normalizeEducation(state.education) || base.resume.education
      },
      contact: {
        ...base.contact,
        eyebrow: cleanStr(p.contactEyebrow) || base.contact.eyebrow,
        headlineLine1: cleanStr(p.headlineLine1) || base.contact.headlineLine1,
        headlineLine2: cleanStr(p.headlineLine2) || base.contact.headlineLine2,
        email: cleanStr(p.email) || base.contact.email,
        mobile: cleanStr(p.mobile || p.phone) || base.contact.mobile,
        address: cleanStr(p.address || p.location) || base.contact.address,
        links: normalizeContactLinks(p.contactLinks || p.contact_details) || base.contact.links
      }
    };

    window.updatePortfolioContent(merged);
  }

  onSnapshot(
    doc(db, profileCol, profileDocId),
    (snap) => {
      if (snap.exists()) {
        state.profile = snap.data();
        emitMerged();
      }
    },
    (err) => console.warn(`Firestore (${profileCol}/${profileDocId}) sync error:`, err)
  );

  const listBindings = [
    [cols.skills || "skills", "skills"],
    [cols.projects || "projects", "projects"],
    [cols.experience || "work_experience", "experience"],
    [cols.education || "education", "education"]
  ];

  listBindings.forEach(([colName, stateKey]) => {
    onSnapshot(
      collection(db, colName),
      (snapshot) => {
        state[stateKey] = snapshot.empty ? null : sortDocsByOrder(snapshot);
        emitMerged();
      },
      (err) => console.warn(`Firestore (${colName}) sync error:`, err)
    );
  });
}

initFirebasePortfolio();
