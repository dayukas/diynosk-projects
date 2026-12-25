import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../lib/firebase';
import {
  DiynoskProject,
  INITIAL_PROJECTS,
  isGithubReleaseUrl,
  isValidLiveUrl,
  ProjectCategory,
  ProjectLinkType,
  ProjectStatus,
  ProjectVisualPreset,
  slugifyProjectName,
} from '../data/projects';

export interface SaveProjectPayload {
  slug?: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  isUpcoming: boolean;
  shortDescription: string;
  overview: string;
  description: string;
  features: string[];
  technologies: string[];
  visualPreset: ProjectVisualPreset;
  imageSrc: string;
  projectUrl: string;
  linkType: ProjectLinkType;
  ctaLabel: string;
  isPlaceholderUrl: boolean;
}

interface ProjectsContextValue {
  projects: DiynoskProject[];
  customProjectSlugs: Set<string>;
  getProjectBySlug: (slug: string) => DiynoskProject | undefined;
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  isAdmin: boolean;
  loadingCloud: boolean;
  cloudError: string | null;
  signIn: () => Promise<void>;
  signOutUser: () => Promise<void>;
  saveProject: (payload: SaveProjectPayload) => Promise<DiynoskProject>;
  deleteProject: (slug: string) => Promise<void>;
  placeholderProjectModal: DiynoskProject | null;
  openVisitProject: (project: DiynoskProject) => void;
  closePlaceholderModal: () => void;
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

function mapCloudProject(id: string, data: Record<string, any>): DiynoskProject {
  const visualPreset = (data.visualPreset || 'blueprint-nodes') as ProjectVisualPreset;
  const imageSrc = typeof data.imageSrc === 'string' ? data.imageSrc : '';
  const projectUrl = typeof data.projectUrl === 'string' ? data.projectUrl : '';
  const isPlaceholderUrl = Boolean(data.isPlaceholderUrl) || !isValidLiveUrl(projectUrl);
  const linkType: ProjectLinkType =
    data.linkType === 'github-release' || isGithubReleaseUrl(projectUrl)
      ? 'github-release'
      : 'website';
  const name = String(data.name || 'Untitled Project');
  const defaultCta =
    linkType === 'github-release' ? `Download ${name}` : `Visit ${name}`;

  return {
    slug: String(data.slug || id),
    name,
    category: (data.category || 'Web Platform') as ProjectCategory,
    status: (data.status || 'In Development') as ProjectStatus,
    featured: Boolean(data.featured),
    isUpcoming: Boolean(data.isUpcoming),
    shortDescription: String(data.shortDescription || ''),
    overview: String(data.overview || data.shortDescription || ''),
    description: String(data.description || data.shortDescription || ''),
    features: Array.isArray(data.features) ? data.features.map(String) : [],
    technologies: Array.isArray(data.technologies) ? data.technologies.map(String) : [],
    visualPreset,
    imageSrc: imageSrc || undefined,
    isVisualPreview: true,
    screenshots: [
      {
        id: `${id}-main`,
        caption: 'Illustrative visual preview — not an actual product screenshot',
        preset: visualPreset,
        imageSrc: imageSrc || undefined,
        isVisualPreview: true,
      },
    ],
    projectUrl: projectUrl || 'https://REPLACE_WITH_PROJECT_URL',
    linkType,
    ctaLabel: typeof data.ctaLabel === 'string' && data.ctaLabel.trim() ? data.ctaLabel.trim() : defaultCta,
    isPlaceholderUrl,
  };
}

export const ProjectsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [cloudProjects, setCloudProjects] = useState<DiynoskProject[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [placeholderProjectModal, setPlaceholderProjectModal] =
    useState<DiynoskProject | null>(null);

  const isAdmin = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  useEffect(() => {
    testConnection();
    return onAuthStateChanged(auth, (next) => {
      setUser(next);
      setAuthReady(true);
    });
  }, []);

  const fetchCloudProjects = useCallback(async (currentUser: User | null) => {
    setLoadingCloud(true);
    setCloudError(null);
    try {
      const pubQ = query(
        collection(db, 'official_projects'),
        where('visibility', '==', 'public'),
        limit(50)
      );
      const pubSnap = await getDocs(pubQ);
      const map = new Map<string, DiynoskProject>();
      pubSnap.docs.forEach((d) => map.set(d.id, mapCloudProject(d.id, d.data())));

      if (currentUser) {
        const ownQ = query(
          collection(db, 'official_projects'),
          where('ownerId', '==', currentUser.uid),
          limit(50)
        );
        const ownSnap = await getDocs(ownQ);
        ownSnap.docs.forEach((d) => map.set(d.id, mapCloudProject(d.id, d.data())));
      }
      setCloudProjects(Array.from(map.values()));
    } catch (error) {
      // Keep baseline static registry functional while surfacing a subtle notice
      console.error('Failed to load cloud projects:', error);
      setCloudError(error instanceof Error ? error.message : 'Cloud sync unavailable');
    } finally {
      setLoadingCloud(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    fetchCloudProjects(user);
  }, [authReady, user, fetchCloudProjects]);

  const projects = useMemo(() => {
    const merged = new Map<string, DiynoskProject>();
    INITIAL_PROJECTS.forEach((p) => merged.set(p.slug, p));
    // Cloud entries override matching slug or append newly added official projects
    cloudProjects.forEach((p) => {
      if (p.isUpcoming || p.slug.startsWith('upcoming-slot-')) return;
      merged.set(p.slug, p);
    });
    return Array.from(merged.values());
  }, [cloudProjects]);

  const customProjectSlugs = useMemo(
    () => new Set(cloudProjects.map((p) => p.slug)),
    [cloudProjects]
  );

  const getProjectBySlug = useCallback(
    (slug: string) => projects.find((p) => p.slug === slug),
    [projects]
  );

  const signIn = useCallback(async () => {
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user') {
        console.error('Sign-in failed:', err);
      }
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const saveProject = useCallback(
    async (payload: SaveProjectPayload): Promise<DiynoskProject> => {
      if (!user) throw new Error('Please sign in first to save projects.');
      const slug =
        payload.slug || `${slugifyProjectName(payload.name) || 'project'}-${Date.now().toString(36).slice(-4)}`;
      const safeImage =
        payload.imageSrc.trim() &&
        (/^https:\/\/.+/.test(payload.imageSrc.trim()) ||
          /^\/src\/assets\/images\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(
            payload.imageSrc.trim()
          ))
          ? payload.imageSrc.trim().slice(0, 500)
          : '';
      const trimmedUrl = payload.projectUrl.trim();
      const safeUrl =
        trimmedUrl && /^https:\/\/.+/.test(trimmedUrl) ? trimmedUrl.slice(0, 500) : '';
      const isPlaceholder =
        payload.isPlaceholderUrl || !safeUrl || safeUrl.includes('REPLACE_WITH_');
      const linkType: ProjectLinkType =
        payload.linkType === 'github-release' || isGithubReleaseUrl(safeUrl)
          ? 'github-release'
          : 'website';
      const cleanName = payload.name.trim().slice(0, 100);
      const cleanCta = payload.ctaLabel.trim().slice(0, 60) ||
        (linkType === 'github-release' ? `Download ${cleanName}` : `Visit ${cleanName}`).slice(0, 60);

      const record = {
        slug,
        name: cleanName,
        category: payload.category,
        status: payload.status,
        featured: Boolean(payload.featured),
        isUpcoming: Boolean(payload.isUpcoming),
        shortDescription: payload.shortDescription.trim().slice(0, 320),
        overview: payload.overview.trim().slice(0, 800),
        description: payload.description.trim().slice(0, 3500),
        features: payload.features.map((f) => f.trim()).filter(Boolean).slice(0, 15),
        technologies: payload.technologies.map((t) => t.trim()).filter(Boolean).slice(0, 15),
        visualPreset: payload.visualPreset,
        imageSrc: safeImage,
        projectUrl: safeUrl,
        linkType,
        ctaLabel: cleanCta,
        isPlaceholderUrl: isPlaceholder,
        visibility: 'public' as const,
      };

      const ref = doc(db, 'official_projects', slug);
      const existsInCloud = customProjectSlugs.has(slug);
      try {
        if (existsInCloud) {
          await updateDoc(ref, {
            name: record.name,
            category: record.category,
            status: record.status,
            featured: record.featured,
            isUpcoming: record.isUpcoming,
            shortDescription: record.shortDescription,
            overview: record.overview,
            description: record.description,
            features: record.features,
            technologies: record.technologies,
            visualPreset: record.visualPreset,
            imageSrc: record.imageSrc,
            projectUrl: record.projectUrl,
            linkType: record.linkType,
            ctaLabel: record.ctaLabel,
            isPlaceholderUrl: record.isPlaceholderUrl,
            visibility: record.visibility,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            ...record,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await fetchCloudProjects(user);
        return mapCloudProject(slug, record);
      } catch (error) {
        handleFirestoreError(
          error,
          existsInCloud ? OperationType.UPDATE : OperationType.CREATE,
          `official_projects/${slug}`
        );
      }
    },
    [user, customProjectSlugs, fetchCloudProjects]
  );

  const deleteProject = useCallback(
    async (slug: string) => {
      if (!user) return;
      try {
        await deleteDoc(doc(db, 'official_projects', slug));
        setCloudProjects((prev) => prev.filter((p) => p.slug !== slug));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `official_projects/${slug}`);
      }
    },
    [user]
  );

  const openVisitProject = useCallback((project: DiynoskProject) => {
    if (!project.isPlaceholderUrl && isValidLiveUrl(project.projectUrl)) {
      const link = document.createElement('a');
      link.href = project.projectUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }
    setPlaceholderProjectModal(project);
  }, []);

  const closePlaceholderModal = useCallback(() => setPlaceholderProjectModal(null), []);

  const value: ProjectsContextValue = {
    projects,
    customProjectSlugs,
    getProjectBySlug,
    user,
    authReady,
    authBusy,
    isAdmin,
    loadingCloud,
    cloudError,
    signIn,
    signOutUser,
    saveProject,
    deleteProject,
    placeholderProjectModal,
    openVisitProject,
    closePlaceholderModal,
  };

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
};

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used inside ProjectsProvider');
  return ctx;
}
