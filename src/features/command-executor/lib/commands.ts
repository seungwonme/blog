import type { CommandResult, ParsedCommand } from "@/entities/command";
import type { VirtualFS } from "@/entities/file-system";
import { getPathSegments, resolvePath } from "@/entities/file-system";
import type { PostMeta } from "@/entities/post";
import { ASCII_BANNER } from "@/shared/lib";

const HELP_TEXT = `Available commands:

  help              Show this help message
  banner            Show welcome banner
  ls                List files in current directory
  cd <dir>          Change directory (cd dev, cd .., cd ~)
  cat <slug>        Read a blog post
  grep <keyword>    Search posts by keyword
  ask "<question>"  Ask AI about blog content
  !                 Toggle AI chat mode (remembers context)
  about             Show profile information
  business          Show business information (opens /business)
  email             Send me an email
  tags              List all tags
  whoami            Who are you?
  hostname          Show hostname
  echo <text>       Print text
  date              Show current date/time
  history           Show command history
  clear             Clear terminal

Keyboard shortcuts:
  Tab               Autocomplete
  ↑/↓               Navigate history
  Ctrl+A/E          Move cursor to start/end
  Ctrl+U            Delete line before cursor
  Ctrl+W            Delete word before cursor
  Ctrl+C            Cancel input
  Ctrl+L / Cmd+K    Clear screen`;

const BUSINESS_TEXT = `# Business information

Aiden (에이든) - a sole proprietorship of Seungwon Ahn (안승원), Republic of Korea. It develops and maintains Fishcut, an open-source video editor.

Full page: [https://www.aidenahn.com/business](https://www.aidenahn.com/business)`;

// ls 출력은 markdown으로 렌더된다. 폴더/파일명을 #cmd: 링크로 만들어
// 클릭 시 해당 명령(cd/cat)이 실행되도록 한다. 권한 문자·정렬은 그대로 유지.
// 폴더 클릭 → cd: 그 디렉토리로 진입하고(prompt·URL 갱신) 내용을 보여준다.
function formatLsHome(fs: VirtualFS<PostMeta>): string {
  const lines: string[] = [];
  for (const dir of fs.directories) {
    const count = fs.files.get(dir)?.length ?? 0;
    lines.push(
      `drwxr-xr-x  [${dir}/](#cmd:${encodeURIComponent(`cd ${dir}`)})\t\t(${count} post${count !== 1 ? "s" : ""})`,
    );
  }
  lines.push(`-rw-r--r--  [about](#cmd:${encodeURIComponent("cat about")})`);
  return lines.join("\n");
}

function formatLsCategory(posts: PostMeta[], category: string): string {
  if (posts.length === 0) return "(empty directory)";
  return posts
    .map((p) => {
      const tags = p.tags.map((t) => `#${t}`).join(" ");
      return `-rw-r--r--  [${p.slug}](#cmd:${encodeURIComponent(`cat ${category}/${p.slug}`)})\t${p.date}\t${tags}`;
    })
    .join("\n");
}

export function executeCommand(
  parsed: ParsedCommand,
  fs: VirtualFS<PostMeta>,
  allPosts: PostMeta[],
  commandHistory: string[],
  aboutContent: string,
): {
  result: CommandResult | null;
  newPath?: string;
  asyncAction?: "cat" | "ask";
  asyncArg?: string;
  openMailto?: boolean;
} {
  if (!parsed.name) {
    return {
      result: {
        type: "error",
        content: `command not found: ${parsed.raw}. Type 'help' for available commands.`,
      },
    };
  }

  switch (parsed.name) {
    case "help":
      return { result: { type: "text", content: HELP_TEXT } };

    case "banner":
      return { result: { type: "banner", content: ASCII_BANNER } };

    case "clear":
      return { result: { type: "clear", content: "" } };

    case "whoami":
      return { result: { type: "text", content: "visitor" } };

    case "hostname":
      return { result: { type: "text", content: "aidenahn.com" } };

    case "echo":
      return {
        result: {
          type: "text",
          content: parsed.args.join(" ") || "",
        },
      };

    case "date":
      return {
        result: {
          type: "text",
          content: new Date().toLocaleString("ko-KR", {
            timeZone: "Asia/Seoul",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }),
        },
      };

    case "about":
      return { result: { type: "markdown", content: aboutContent } };

    case "business":
      return { result: { type: "markdown", content: BUSINESS_TEXT } };

    case "history": {
      if (commandHistory.length === 0) {
        return { result: { type: "text", content: "(no history)" } };
      }
      const lines = commandHistory
        .map((cmd, i) => `  ${String(i + 1).padStart(4)}  ${cmd}`)
        .join("\n");
      return { result: { type: "text", content: lines } };
    }

    case "tags": {
      const tagCounts = new Map<string, number>();
      for (const post of allPosts) {
        for (const tag of post.tags) {
          tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
        }
      }
      if (tagCounts.size === 0) {
        return { result: { type: "text", content: "(no tags)" } };
      }
      const lines = Array.from(tagCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([tag, count]) => `  #${tag}\t(${count})`)
        .join("\n");
      return { result: { type: "text", content: lines } };
    }

    case "ls": {
      const target = parsed.args[0];
      const targetPath = target
        ? resolvePath(fs.currentPath, target)
        : fs.currentPath;
      const segments = getPathSegments(targetPath);
      if (segments.length === 0) {
        return {
          result: { type: "listing", content: formatLsHome(fs) },
        };
      }
      const category = segments[0].toLowerCase();
      const posts = fs.files.get(category);
      if (!posts) {
        return {
          result: {
            type: "error",
            content: `ls: cannot access '${target ?? targetPath}': No such directory`,
          },
        };
      }
      return {
        result: { type: "listing", content: formatLsCategory(posts, category) },
      };
    }

    case "cd": {
      const target = parsed.args[0];
      if (!target) {
        return { newPath: "~", result: null };
      }
      const newPath = resolvePath(fs.currentPath, target);
      if (newPath === "~") {
        return { newPath: "~", result: null };
      }
      const segments = getPathSegments(newPath);
      if (segments.length === 1) {
        const category = segments[0].toLowerCase();
        if (fs.directories.includes(category)) {
          // 디렉토리 진입 시 내용도 함께 보여준다(클릭/타이핑 모두 동일 UX).
          // 카테고리를 소문자로 정규화해 대소문자 무관 매칭 + 경로 일치 유지.
          const dirPosts = fs.files.get(category) ?? [];
          return {
            newPath: `~/${category}`,
            result: {
              type: "listing",
              content: formatLsCategory(dirPosts, category),
            },
          };
        }
      }
      return {
        result: {
          type: "error",
          content: `cd: no such directory: ${target}`,
        },
      };
    }

    case "cat": {
      const arg = parsed.args[0];
      if (!arg) {
        return {
          result: { type: "error", content: "cat: missing operand" },
        };
      }

      // Handle "about" file at home directory
      if (arg === "about") {
        return { result: { type: "markdown", content: aboutContent } };
      }

      // Resolve slug based on current path and argument
      let slug: string;
      if (arg.includes("/")) {
        // Explicit path: "cat dev/hello-world"
        const parts = arg.split("/");
        const targetSlug = parts.pop() ?? arg;
        const targetDir = parts.join("/").toLowerCase();
        const dirPosts = fs.files.get(targetDir);
        if (!dirPosts?.some((p) => p.slug === targetSlug)) {
          return {
            result: {
              type: "error",
              content: `cat: ${arg}: No such file or directory`,
            },
          };
        }
        slug = targetSlug;
      } else {
        const segments = getPathSegments(fs.currentPath);
        if (segments.length > 0) {
          // Inside a category directory: only files in this directory
          const categoryPosts = fs.files.get(segments[0].toLowerCase());
          if (!categoryPosts?.some((p) => p.slug === arg)) {
            return {
              result: {
                type: "error",
                content: `cat: ${arg}: No such file in ${fs.currentPath}`,
              },
            };
          }
          slug = arg;
        } else {
          // At home directory: no post files here, only 'about'
          return {
            result: {
              type: "error",
              content: `cat: ${arg}: No such file. Try 'ls' to see available files.`,
            },
          };
        }
      }
      return { asyncAction: "cat", asyncArg: slug, result: null };
    }

    case "grep": {
      const keyword = parsed.args.join(" ");
      if (!keyword) {
        return {
          result: { type: "error", content: "grep: missing pattern" },
        };
      }
      const lower = keyword.toLowerCase();
      const matches = allPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.tags.some((t) => t.toLowerCase().includes(lower)),
      );
      if (matches.length === 0) {
        return {
          result: {
            type: "error",
            content: `grep: no results for "${keyword}"`,
          },
        };
      }
      const content = matches
        .map(
          (p) =>
            `${p.slug}\t${p.date}\t${p.tags.map((t) => `#${t}`).join(" ")}\n  ${p.description || p.title}`,
        )
        .join("\n\n");
      return { result: { type: "posts", content } };
    }

    case "ask": {
      const question = parsed.args.join(" ");
      if (!question) {
        return {
          result: {
            type: "error",
            content: 'ask: missing question. Usage: ask "your question"',
          },
        };
      }
      return { asyncAction: "ask", asyncArg: question, result: null };
    }

    case "email":
      return {
        result: {
          type: "text",
          content: "Opening email client...",
        },
        openMailto: true,
      };

    default:
      return {
        result: {
          type: "error",
          content: `command not found: ${parsed.raw}. Type 'help' for available commands.`,
        },
      };
  }
}
