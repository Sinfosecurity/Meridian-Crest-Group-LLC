import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// ─── Types ──────────────────────────────────────────────────────────────────
export interface PostFrontmatter {
  title:       string;
  description: string;
  date:        string;
  author:      string;
  category:    string;
  tags?:       string[];
  featured?:   boolean;
  draft?:      boolean;
  coverImage?: string;
  seoTitle?:   string;
  seoDesc?:    string;
}

export interface Post extends PostFrontmatter {
  slug:        string;
  content:     string;
  readingTime: string;
  wordCount:   number;
  featured:    boolean;
}

export interface CaseStudyFrontmatter {
  title:        string;
  client:       string;
  industry:     string;
  service:      string;
  date:         string;
  duration?:    string;
  challenge:    string;
  outcome:      string;
  metrics?:     { label: string; value: string; delta?: string }[];
  featured?:    boolean;
  draft?:       boolean;
  coverImage?:  string;
}

export interface CaseStudy extends CaseStudyFrontmatter {
  slug:     string;
  content:  string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getFilePaths(dir: string): string[] {
  const full = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => path.join(full, f));
}

function parseFile<T>(filePath: string): { data: T; content: string; slug: string } {
  const raw  = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const slug = path.basename(filePath, path.extname(filePath));
  return { data: data as T, content, slug };
}

// ─── Blog Posts ──────────────────────────────────────────────────────────────
export function getAllPosts(): Post[] {
  return getFilePaths("blog")
    .map((fp) => {
      const { data, content, slug } = parseFile<PostFrontmatter>(fp);
      const rt = readingTime(content);
      return {
        ...data,
        slug,
        content,
        readingTime: rt.text,
        wordCount:   rt.words,
        featured:    Boolean(data.featured),
      } satisfies Post;
    })
    .filter((p) => !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  const fp = path.join(CONTENT_ROOT, "blog", `${slug}.mdx`);
  if (!fs.existsSync(fp)) return null;
  const { data, content } = parseFile<PostFrontmatter>(fp);
  const rt = readingTime(content);
  return { ...data, slug, content, readingTime: rt.text, wordCount: rt.words, featured: Boolean(data.featured) };
}

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedPosts(n = 3): Post[] {
  const featured = getAllPosts().filter((p) => p.featured);
  return featured.length >= n ? featured.slice(0, n) : getAllPosts().slice(0, n);
}

// ─── Case Studies ─────────────────────────────────────────────────────────────
export function getAllCaseStudies(): CaseStudy[] {
  return getFilePaths("case-studies")
    .map((fp) => {
      const { data, content, slug } = parseFile<CaseStudyFrontmatter>(fp);
      return { ...data, slug, content } satisfies CaseStudy;
    })
    .filter((cs) => !cs.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const fp = path.join(CONTENT_ROOT, "case-studies", `${slug}.mdx`);
  if (!fs.existsSync(fp)) return null;
  const { data, content } = parseFile<CaseStudyFrontmatter>(fp);
  return { ...data, slug, content };
}

export function getCaseStudiesByService(service: string): CaseStudy[] {
  return getAllCaseStudies().filter(
    (cs) => cs.service.toLowerCase() === service.toLowerCase()
  );
}
