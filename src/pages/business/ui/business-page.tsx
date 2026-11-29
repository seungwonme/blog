import type { ReactNode } from "react";
import { createWebPageJsonLd, JsonLd } from "@/shared/lib";
import {
  BUSINESS_DESCRIPTION,
  BUSINESS_URL,
  CONTACT_EMAIL,
  FISHCUT_LINKS,
} from "../model/business";

type Language = "en" | "ko";

const linkClass =
  "text-blue-700 underline underline-offset-2 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-blue-700";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-700">
        {children}
      </div>
    </section>
  );
}

function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {rows.map(([term, value]) => (
        <div
          key={term}
          className="grid gap-1 px-4 py-3 sm:grid-cols-[14rem_1fr]"
        >
          <dt className="font-medium text-slate-900">{term}</dt>
          <dd className="text-slate-700">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function EmailLink() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
      {CONTACT_EMAIL}
    </a>
  );
}

function LegalLinks({ language }: { language: Language }) {
  const ko = language === "ko";
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      <li>
        {ko ? "제품 사이트: " : "Product site: "}
        <ExternalLink href={FISHCUT_LINKS.site}>
          {FISHCUT_LINKS.site}
        </ExternalLink>
      </li>
      <li>
        {ko ? "개인정보처리방침: " : "Privacy policy: "}
        <ExternalLink href={FISHCUT_LINKS.privacy}>
          {FISHCUT_LINKS.privacy}
        </ExternalLink>
      </li>
      <li>
        {ko ? "이용약관: " : "Terms of service: "}
        <ExternalLink href={FISHCUT_LINKS.terms}>
          {FISHCUT_LINKS.terms}
        </ExternalLink>
      </li>
    </ul>
  );
}

function EnglishContent() {
  return (
    <article lang="en" id="en" className="scroll-mt-6">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        Business information
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-slate-700">
        Aiden (에이든) is a sole proprietorship of Seungwon Ahn (안승원) in the
        Republic of Korea. It develops and maintains Fishcut, an open-source
        video editor for macOS.
      </p>

      <Section title="What we do">
        <p>
          Fishcut is a desktop video editor for macOS, released as open source
          under the Apache-2.0 license. It opens CapCut drafts and lets creators
          and AI agents edit them. Creators can then publish to their own
          YouTube, Instagram and TikTok accounts and review each video's
          performance on a Metrics screen.
        </p>
        <Features
          items={[
            "Open CapCut drafts and edit them on your Mac",
            "Edit by hand or with an AI agent",
            "Publish to your own YouTube, Instagram and TikTok accounts",
            "Review each video's performance on a Metrics screen",
          ]}
        />
      </Section>

      <Section title="Product and policies">
        <LegalLinks language="en" />
      </Section>

      <Section title="TikTok data">
        <p>
          Fishcut reads only TikTok accounts whose owner authorized it. It keeps
          that data on the creator's own computer. It does not sell or share the
          data, and it does not use it for creator discovery or advertising.
        </p>
      </Section>

      <Section title="Business details">
        <Facts
          rows={[
            ["Business name", "Aiden (에이든)"],
            ["Business type", "Sole proprietorship (개인사업자)"],
            ["Proprietor", "Seungwon Ahn (안승원)"],
            ["Country", "Republic of Korea"],
            ["Product", "Fishcut, open-source (Apache-2.0) macOS video editor"],
            ["Contact", <EmailLink key="email" />],
          ]}
        />
      </Section>

      <Section title="Contact">
        <p>
          For questions about the business or Fishcut, write to <EmailLink />.
        </p>
      </Section>
    </article>
  );
}

function KoreanContent() {
  return (
    <article lang="ko" id="ko" className="scroll-mt-6">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900">
        사업자 정보
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-slate-700">
        에이든(Aiden)은 대한민국의 안승원 개인사업자입니다. macOS용 오픈소스
        영상 편집기 Fishcut을 개발하고 유지합니다.
      </p>

      <Section title="하는 일">
        <p>
          Fishcut은 Apache-2.0 라이선스로 공개한 macOS 데스크톱 영상
          편집기입니다. CapCut 초안을 열어 크리에이터와 AI 에이전트가 함께
          편집하고, 크리에이터 본인의 YouTube, Instagram, TikTok 계정에
          게시하며, 영상별 성과를 지표(Metrics) 화면에서 확인할 수 있습니다.
        </p>
        <Features
          items={[
            "Mac에서 CapCut 초안을 열어 편집",
            "직접 편집하거나 AI 에이전트와 편집",
            "본인의 YouTube, Instagram, TikTok 계정에 게시",
            "영상별 성과를 지표(Metrics) 화면에서 확인",
          ]}
        />
      </Section>

      <Section title="제품과 정책">
        <LegalLinks language="ko" />
      </Section>

      <Section title="TikTok 데이터">
        <p>
          Fishcut은 계정 소유자가 허용한 TikTok 계정만 읽습니다. 그 데이터는
          크리에이터 본인의 컴퓨터에만 보관하며, 판매하거나 공유하지 않고
          크리에이터 발굴이나 광고에도 쓰지 않습니다.
        </p>
      </Section>

      <Section title="사업자 정보">
        <Facts
          rows={[
            ["상호", "에이든 (Aiden)"],
            ["사업자 유형", "개인사업자"],
            ["대표자", "안승원 (Seungwon Ahn)"],
            ["국가", "대한민국"],
            ["제품", "Fishcut, 오픈소스(Apache-2.0) macOS 영상 편집기"],
            ["연락처", <EmailLink key="email" />],
          ]}
        />
      </Section>

      <Section title="문의">
        <p>
          사업이나 Fishcut에 관한 문의는 <EmailLink />로 보내 주세요.
        </p>
      </Section>
    </article>
  );
}

export function BusinessPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-[system-ui,-apple-system,'Segoe_UI',Roboto,'Noto_Sans_KR','Apple_SD_Gothic_Neo',sans-serif] text-slate-900">
      <JsonLd
        data={createWebPageJsonLd({
          title: "Business - Aiden",
          description: BUSINESS_DESCRIPTION,
          url: BUSINESS_URL,
          inLanguage: "en",
        })}
      />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4">
          <a href="/" className="text-lg font-semibold text-slate-900">
            Aiden{" "}
            <span className="font-normal text-slate-500">aidenahn.com</span>
          </a>
          <nav aria-label="Language" className="flex gap-3 text-sm">
            <a href="#en" hrefLang="en" lang="en" className={linkClass}>
              English
            </a>
            <a href="#ko" hrefLang="ko" lang="ko" className={linkClass}>
              한국어
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <EnglishContent />
        <hr className="my-14 border-slate-200" />
        <KoreanContent />
      </main>
    </div>
  );
}
