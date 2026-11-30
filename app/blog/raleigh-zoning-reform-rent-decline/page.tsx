import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";

const URL = "https://www.kiminvestment.com/blog/raleigh-zoning-reform-rent-decline";
const TITLE = "공급이 답이었다 — 롤리, 조닝 개혁 후 실질 임대료 15% 하락";
const DESCRIPTION =
  "노스캐롤라이나 롤리가 2021~2022년 조닝 개혁 후 주택 인허가를 74% 늘리자 2022~2025년 실질 임대료가 15% 하락했습니다. 퓨 자선재단 연구 내용과 선벨트 임대 투자자가 확인해야 할 공급 지표를 정리합니다.";
const COVER = "https://images.unsplash.com/photo-1756534919400-8b2562d76fe6";

export const metadata: Metadata = {
  title: `${TITLE} | 김통찰의 미국 부동산`,
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "김통찰의 미국 부동산",
    locale: "ko_KR",
    images: [`${COVER}?w=1200&q=80`],
    type: "article",
    publishedTime: "2026-11-30",
  },
};

const BLUE = "#3b82f6";
const RED = "#ef4444";
const GREEN = "#16a34a";

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-3 items-start px-4 py-3 rounded-xl my-4"
      style={{
        background: "rgba(201,168,76,0.08)",
        border: "1px solid rgba(201,168,76,0.25)",
      }}
    >
      <span style={{ fontSize: 20, lineHeight: 1.4, flexShrink: 0 }}>💡</span>
      <span className="text-sm leading-relaxed" style={{ color: "#bbb" }}>
        {children}
      </span>
    </div>
  );
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex gap-3 items-start px-4 py-3 rounded-xl my-4"
      style={{
        background: "rgba(220,38,38,0.07)",
        border: "1px solid rgba(220,38,38,0.3)",
      }}
    >
      <span style={{ fontSize: 20, lineHeight: 1.4, flexShrink: 0 }}>⚠️</span>
      <span className="text-sm leading-relaxed" style={{ color: "#bbb" }}>
        {children}
      </span>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <div className="space-y-2 mt-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-start gap-3">
          <span
            className="text-sm font-bold mt-0.5 flex-shrink-0"
            style={{ color: BLUE }}
          >
            ✓
          </span>
          <span className="text-sm" style={{ color: "#bbb" }}>
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <>
      <div className={`flex items-center gap-3 ${sub ? "mb-2" : "mb-6"}`}>
        <div
          style={{ background: BLUE, width: 4 }}
          className="h-6 rounded-full flex-shrink-0"
        />
        <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          {children}
        </h2>
      </div>
      {sub && (
        <p className="mb-6 text-sm" style={{ color: "#888", paddingLeft: 16 }}>
          {sub}
        </p>
      )}
    </>
  );
}

function P({ children, last }: { children: React.ReactNode; last?: boolean }) {
  return (
    <p
      className={`text-base leading-relaxed ${last ? "" : "mb-4"}`}
      style={{ color: "#bbb" }}
    >
      {children}
    </p>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: "var(--foreground)" }}>{children}</strong>;
}

type Row = { label: string; value: string; color?: string };

function DataTable({
  title,
  color,
  rows,
}: {
  title: string;
  color: string;
  rows: Row[];
}) {
  return (
    <div
      className="rounded-2xl overflow-hidden mb-5"
      style={{ border: "1px solid var(--border)" }}
    >
      <div
        className="px-5 py-3"
        style={{ background: `${color}26`, borderBottom: "1px solid var(--border)" }}
      >
        <p className="font-bold text-sm" style={{ color }}>
          {title}
        </p>
      </div>
      <div style={{ background: "var(--surface)" }}>
        {rows.map(({ label, value, color: c }, i) => (
          <div
            key={label}
            className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 px-5 py-3 text-sm"
            style={{ borderTop: i === 0 ? "none" : "1px solid var(--border)" }}
          >
            <span style={{ color: "#888" }}>{label}</span>
            <span
              className="font-semibold sm:text-right"
              style={{ color: c || "var(--foreground)" }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RaleighZoningReformRentDeclinePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* ── 히어로 섹션 ── */}
      <section
        className="rounded-2xl overflow-hidden mb-14 relative"
        style={{
          background: "#0f172a",
          border: "1px solid #1e293b",
          minHeight: 360,
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(59,130,246,0.05)" }} />
        <div
          className="relative z-10 p-8 md:p-12 w-full flex flex-col justify-end"
          style={{ minHeight: 360 }}
        >
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4 self-start"
            style={{ background: "rgba(59,130,246,0.15)", color: BLUE }}
          >
            📊 미국 시장 분석
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            공급이 답이었다
          </h1>
          <p className="text-2xl md:text-3xl font-bold mb-3" style={{ color: BLUE }}>
            롤리, 조닝 개혁 후 실질 임대료 15% 하락
          </p>
          <p className="text-base mb-6" style={{ color: "#94a3b8", maxWidth: 560 }}>
            인구가 늘어도 임대료가 내려간 도시. 퓨 자선재단 연구로 본 롤리의 공급
            실험과 임대 투자자가 읽어야 할 신호를 정리했습니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-block font-semibold px-6 py-3 rounded-xl text-sm transition-opacity hover:opacity-80"
              style={{ background: BLUE, color: "#fff" }}
            >
              투자 상담 신청하기 →
            </Link>
            <Link
              href="/blog"
              className="inline-block font-semibold px-6 py-3 rounded-xl text-sm transition-opacity hover:opacity-80"
              style={{ border: `1px solid ${BLUE}`, color: BLUE }}
            >
              블로그 전체보기
            </Link>
          </div>
        </div>
      </section>

      {/* ── 글 메타 정보 ── */}
      <div
        className="flex flex-wrap items-center gap-4 mb-14 pb-6"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{ background: "rgba(59,130,246,0.15)", color: BLUE }}
        >
          투자 가이드
        </span>
        <span className="text-xs" style={{ color: "#666" }}>
          2026년 11월 기준 · 읽는 시간 약 7분 · 김통찰
        </span>
        <div className="flex flex-wrap gap-2 ml-auto">
          {["롤리", "조닝 개혁", "임대료", "주택 공급", "선벨트"].map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md"
              style={{
                background: "var(--surface-2)",
                color: "#888",
                border: "1px solid var(--border)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <ShareButtons title={TITLE} url={URL} />

      {/* ── 도입 ── */}
      <section className="mb-14">
        <P>
          미국 부동산 투자자들이 지역을 고를 때 가장 먼저 보는 지표는 인구
          증가입니다. 사람이 몰리는 도시는 임대 수요가 늘고, 임대료도 오른다는
          논리입니다. 그런데 최근 발표된 연구 하나가 이 공식에 중요한 단서를
          달았습니다. 미국 내에서도 인구가 가장 빠르게 늘어나는 도시 중 하나인
          노스캐롤라이나주 롤리(Raleigh)에서{" "}
          <B>물가를 반영한 실질 임대료가 3년 사이 15% 떨어졌다</B>는 내용입니다.
        </P>
        <P last>
          2026년 11월 퓨 자선재단(The Pew Charitable Trusts, 미국의 비영리 정책
          연구기관)이 발표한 이 보고서는 하락의 원인으로 롤리 시의회가 2021~2022년에
          단행한{" "}
          <span style={{ color: BLUE }} className="font-semibold">
            조닝(Zoning, 토지 용도 규제) 개혁
          </span>
          을 지목했습니다. 오늘은 이 연구 내용을 구체적으로 정리하고, 임대 투자자
          입장에서 무엇을 읽어야 하는지 살펴보겠습니다.
        </P>
      </section>

      {/* ── 대표 이미지 ── */}
      <div
        className="rounded-2xl overflow-hidden mb-2"
        style={{ border: "1px solid var(--border)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${COVER}?w=900&q=80`}
          alt="신축 타운하우스가 나란히 늘어선 주거 단지"
          className="w-full object-cover"
          style={{ maxHeight: 420 }}
        />
      </div>
      <p className="text-xs mb-14 text-center" style={{ color: "#555" }}>
        Photo by Troy Mortier on Unsplash
      </p>

      {/* ── 섹션 1 ── */}
      <section className="mb-14">
        <SectionTitle>롤리는 어떤 도시인가</SectionTitle>
        <P>
          롤리는 노스캐롤라이나주의 주도로, 인근 더럼(Durham), 채플힐(Chapel
          Hill)과 함께 리서치 트라이앵글(Research Triangle, 대학·연구소 밀집
          지역)이라 불리는 지역을 이룹니다. 대학과 연구소, 기술·바이오 기업이 몰려
          있어 일자리를 찾아 이주하는 인구가 꾸준히 늘어 왔습니다.
        </P>
        <P last>
          문제는 집이 그 속도를 따라가지 못했다는 점입니다. 2020~2021년에 임대료와
          집값이 급등했고, 2017~2022년 5년 동안 롤리의 임대료는{" "}
          <B>38%</B> 올랐습니다. 같은 기간 미국 전체 상승률 29%보다 훨씬 가파른
          수치입니다.
        </P>
      </section>

      {/* ── 섹션 2 ── */}
      <section className="mb-14">
        <SectionTitle sub="롤리는 한 가지 규제만 바꾼 것이 아니라 여러 정책을 묶어서 추진했습니다.">
          롤리가 바꾼 규제들
        </SectionTitle>

        <div className="space-y-4">
          {[
            {
              no: "01",
              title: "형태 중심 조닝 확대",
              body: (
                <>
                  2013년에 도입한 형태 기반 조닝(Form-based Zoning, 세대 수가 아니라
                  건물의 크기와 형태로 규제하는 방식)을 2021년 조례로 확대했습니다.
                  단독주택 전용 구역을 제외한 모든 구역에서{" "}
                  <B>에이커당 세대 수 제한</B>을 없앴습니다.
                </>
              ),
            },
            {
              no: "02",
              title: "미싱 미들 주택 허용",
              body: (
                <>
                  타운홈, 2~4세대 주택(Duplex, Triplex, Quadplex), 코티지
                  코트(Cottage Court, 작은 주택 여러 채가 마당을 공유하는 단지),
                  ADU(Accessory Dwelling Unit, 본채 옆에 짓는 부속 주택), 타이니 홈을
                  지을 수 있게 했습니다. 단독주택과 대형 아파트 사이의 중간 밀도
                  주택을 흔히 <B>미싱 미들(Missing Middle)</B>이라고 부릅니다.
                </>
              ),
            },
            {
              no: "03",
              title: "대중교통 인근 아파트 허용",
              body: (
                <>
                  자주 운행하는 대중교통 노선 주변에 아파트를 지을 수 있도록 하고,
                  저렴 주택을 포함하면 <B>밀도를 더 높여 주는 인센티브</B>를
                  도입했습니다.
                </>
              ),
            },
            {
              no: "04",
              title: "주차 의무 폐지",
              body: (
                <>
                  신규 개발 시 일정 수의 주차 공간을 반드시 확보하도록 한 규정을
                  없앴습니다. 주차장 비용 때문에 사업성이 나오지 않던 부지에도 주택을
                  지을 수 있게 됐습니다.
                </>
              ),
            },
          ].map(({ no, title, body }) => (
            <div
              key={no}
              className="rounded-2xl p-6 flex gap-5"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span
                className="text-2xl font-bold flex-shrink-0 w-10 text-center"
                style={{ color: BLUE }}
              >
                {no}
              </span>
              <div className="w-full">
                <p className="font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                  {title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#bbb" }}>
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <WarningBox>
          이 개혁은 처음부터 순탄하지 않았습니다. 기존 주민들의 반대가 있었고 시의회
          내에서도 논란이 컸던 정책입니다.
        </WarningBox>
      </section>

      {/* ── 섹션 3 ── */}
      <section className="mb-14">
        <SectionTitle sub="퓨 자선재단 보고서에 담긴 핵심 수치를 공급과 임대료·인구로 나눠 정리했습니다.">
          숫자로 보는 결과
        </SectionTitle>

        <DataTable
          title="표 1 · 공급 변화"
          color={BLUE}
          rows={[
            {
              label: "롤리 연평균 신규 주택",
              value: "3,301세대(2017~2020) → 약 5,730세대(2021~2024) · 74% 증가",
              color: BLUE,
            },
            { label: "같은 기간 노스캐롤라이나 전체 인허가 증가율", value: "약 29%" },
            { label: "2021년 이후 타운하우스 인허가", value: "2,000건 이상", color: BLUE },
          ]}
        />

        <DataTable
          title="표 2 · 임대료와 인구"
          color="#8b5cf6"
          rows={[
            {
              label: "2017~2022년 임대료 상승률",
              value: "롤리 38% · 미국 전체 29%",
              color: RED,
            },
            { label: "개혁 이후 임대료 상승률", value: "미국 평균의 절반 수준" },
            {
              label: "2022~2025년 물가 반영 실질 임대료",
              value: "15% 하락",
              color: GREEN,
            },
            {
              label: "2022~2025년 인구 증가율",
              value: "롤리 6.5%(약 31,000명) · 노스캐롤라이나 4.6% · 미국 2.5%",
            },
          ]}
        />

        <P>
          눈여겨볼 점은 <B>인구가 줄어서 임대료가 내려간 것이 아니라는 사실</B>
          입니다. 롤리는 같은 기간 미국 평균보다 두 배 이상 빠르게 인구가
          늘었습니다. 수요가 강하게 늘어나는 상황에서도 공급이 더 빠르게 늘면
          임대료는 실질적으로 하락할 수 있다는 것을 보여 줍니다.
        </P>

        <TipBox>
          <B>실질 임대료(Inflation-adjusted Rent, 물가 반영 임대료)</B>는 물가
          상승분을 뺀 임대료입니다. 15% 하락은 통장에 찍히는 월세 금액이 15%
          줄었다는 뜻이 아니라, 월세가 물가만큼 오르지 못해 실제 가치가 그만큼
          낮아졌다는 의미입니다.
        </TipBox>
      </section>

      {/* ── 섹션 4 ── */}
      <section className="mb-14">
        <SectionTitle>어떤 집의 임대료가 가장 많이 내렸나</SectionTitle>
        <P>
          퓨 연구에 따르면 임대료 하락 폭이 가장 컸던 곳은{" "}
          <B>오래된 건물과 임대료가 낮은 유닛</B>이었습니다. 새 타운홈과 아파트가
          공급되자 기존 세입자 일부가 신축으로 옮겨 갔고, 구축 주택의 집주인들은
          세입자를 붙잡기 위해 임대료를 조정해야 했다는 해석이 가능합니다.
        </P>
        <P last>
          시 정부는 이와 별도로 저렴 주택 공급도 함께 추진했습니다. 2020년 주택
          채권(Housing Bond, 주택 사업 재원을 마련하기 위한 지방채)으로 지역
          중위소득 80% 이하 가구를 위한 주택이 2,000세대 넘게 만들어졌습니다.
          대중교통 인근 밀도 보너스로 2021~2024년 약 200세대가 추가됐고, 2026년에는
          주민투표에서 새 주택 채권도 통과됐습니다.
        </P>
      </section>

      {/* ── 섹션 5 ── */}
      <section className="mb-14">
        <SectionTitle>연구를 읽을 때 주의할 점</SectionTitle>
        <WarningBox>
          이 결과를 조닝 개혁만의 효과로 단정하기는 어렵습니다. 2023~2025년에는
          롤리뿐 아니라 선벨트(Sun Belt, 미국 남부·남서부의 따뜻한 지역) 전역에서
          신규 아파트 공급이 한꺼번에 쏟아지면서 임대료가 약세를 보였습니다. 금리
          상승 같은 전반적인 시장 환경도 함께 작용했을 수 있습니다. 다만 같은 기간
          롤리의 인허가 증가율이 주 전체보다 두 배 이상 높았다는 점에서, 규제 완화가
          공급을 끌어올린 것은 분명해 보입니다.
        </WarningBox>
      </section>

      {/* ── 섹션 6 ── */}
      <section className="mb-14">
        <SectionTitle>임대 투자자가 읽어야 할 신호</SectionTitle>
        <P>
          이 연구는 주택 정책 측면에서는 성공 사례이지만, 임대 투자자에게는 반대
          방향의 신호이기도 합니다.{" "}
          <B>신규 공급이 많은 도시에서는 임대료 상승을 기대하기 어렵다</B>는 뜻이기
          때문입니다.
        </P>
        <P>
          저는 투자 지역을 검토할 때 인구 증가율만큼이나 공급 지표를 중요하게
          봅니다. 롤리 사례를 계기로 아래 항목을 함께 확인해 보시기를 권합니다.
        </P>

        <div
          className="rounded-2xl p-6"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <p className="font-semibold mb-1" style={{ color: "var(--foreground)" }}>
            투자 지역 공급 점검 체크리스트
          </p>
          <CheckList
            items={[
              "해당 도시의 최근 5년 연간 주택 인허가(Building Permit, 건축 허가) 추이",
              "인허가 증가율과 인구 증가율 비교 — 공급이 수요보다 빠르게 늘고 있지는 않은지",
              "시의회의 조닝 개혁 여부 — 타운홈, ADU, 다세대 허용, 주차 규정 완화 등",
              "투자하려는 주택과 같은 가격대의 신축 공급 계획",
              "구축·저가 유닛이라면 신축 공급에 따른 공실 위험과 임대료 조정 가능성",
            ]}
          />
        </div>

        <TipBox>
          반대로 생각하면, 조닝 규제가 까다롭고 신규 공급이 막혀 있는 지역은 인구
          증가가 완만해도 임대료가 꾸준히 유지될 수 있습니다.{" "}
          <B>수요만 보지 말고 공급까지 함께 보는 것</B>이 지역 선정의 핵심입니다.
        </TipBox>
      </section>

      {/* ── 마무리 ── */}
      <section className="mb-14">
        <SectionTitle>마무리</SectionTitle>
        <P>
          롤리의 사례는 사람이 몰리는 도시라고 해서 임대료가 계속 오르지는 않는다는
          점을 보여 줍니다. 집이 충분히 지어지면 임대료는 내려갈 수 있고, 그 영향은
          오래되고 저렴한 주택에 가장 먼저 나타납니다. 선벨트 지역에 투자를 검토하고
          계신다면, 해당 도시의 인허가 데이터와 조닝 정책 변화를 꼭 함께 확인해
          보시기 바랍니다.
        </P>
        <p className="text-xs leading-relaxed mb-4" style={{ color: "#666" }}>
          출처:{" "}
          <a
            href="https://www.pew.org/en/research-and-analysis/articles/2026/11/16/raleigh-rents-fell-after-wave-of-new-townhouses-and-apartments"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#888", textDecoration: "underline" }}
          >
            The Pew Charitable Trusts, Raleigh Rents Fell After Wave of New
            Townhouses and Apartments (2026년 11월 16일)
          </a>
        </p>
        <P last>
          궁금한 점이 있으시면{" "}
          <Link href="/contact" style={{ color: BLUE, textDecoration: "underline" }}>
            문의하기
          </Link>{" "}
          페이지를 통해 언제든지 질문해 주세요.
        </P>
      </section>

      <ShareButtons title={TITLE} url={URL} />

      {/* ── 함께 읽으면 좋은 글 ── */}
      <section className="mb-14">
        <SectionTitle sub="투자 지역을 고르기 전에 아래 글들도 함께 읽어보시기 바랍니다.">
          함께 읽으면 좋은 글
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              href: "/blog/us-investment-region-guide",
              category: "부동산 투자 기초",
              title: "미국 부동산 투자, 어느 지역이 좋을까? — 한국인을 위한 지역별 완전 가이드",
              excerpt:
                "텍사스·플로리다·미시간·조지아·캘리포니아 5개 지역을 현금흐름·인구증가·세금·관리 난이도 기준으로 비교합니다. 한국인 초보 투자자를 위한 추천 전략 포함.",
            },
            {
              href: "/blog/us-real-estate-return-rate-example",
              category: "투자 가이드",
              title: "미국 부동산 수익률은 실제로 얼마나 될까? — 실제 사례로 쉽게 이해하기",
              excerpt:
                "미국 중서부 렌탈 투자 시나리오로 현금흐름, NOI, 집값 상승, 원금 상환을 모두 합산한 실제 수익률을 단계별로 계산해 드립니다. 4.5%에서 22%까지, 숫자가 달라지는 이유를 쉽게 설명합니다.",
            },
          ].map(({ href, category, title, excerpt }) => (
            <Link
              key={href}
              href={href}
              className="rounded-2xl p-5 flex flex-col gap-3 transition-all hover:border-[var(--gold)]"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full self-start"
                style={{ background: "rgba(59,130,246,0.15)", color: BLUE }}
              >
                {category}
              </span>
              <p
                className="font-semibold text-sm leading-snug"
                style={{ color: "var(--foreground)" }}
              >
                {title}
              </p>
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: "#888" }}>
                {excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 하단 CTA ── */}
      <section className="rounded-2xl p-10 text-center bg-blue-600">
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">
          투자 지역, 공급까지 함께 보고 계신가요?
        </h2>
        <p className="text-sm mb-8 mx-auto text-blue-100" style={{ maxWidth: 460 }}>
          인구 증가만 보고 고른 지역이 몇 년 뒤 공급 과잉에 빠질 수 있습니다. 관심
          있는 도시의 시장 분석이 궁금하시면 편하게 문의해 주세요.
        </p>
        <Link
          href="/contact"
          className="inline-block font-semibold px-7 py-3 rounded-xl text-sm transition-opacity hover:opacity-80 bg-white"
          style={{ color: "#2563eb" }}
        >
          문의하기
        </Link>
      </section>
    </div>
  );
}
