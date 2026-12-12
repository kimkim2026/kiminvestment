import type { Metadata } from "next";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";

const URL = "https://www.kiminvestment.com/blog/seoul-apartment-volatility";
const TITLE = "서울 집값의 진짜 문제는 '높이'가 아니라 '출렁임'입니다";
const DESCRIPTION =
  "2020~2025년 서울, 뉴욕, 미국 전국 집값을 같은 방식의 실거래 지수로 비교했습니다. 연평균 상승률은 비슷한데 서울만 2.5~5배 크게 흔들렸고, 그 출렁임이 불안과 정책의 악순환을 만듭니다.";
const COVER = "https://images.unsplash.com/photo-1691071207776-4c90bc27005d";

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
    publishedTime: "2026-12-12",
  },
};

const BLUE = "#3b82f6";
const RED = "#ef4444";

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

type Card = { title: string; body: string };

function NumberedCards({ items }: { items: Card[] }) {
  return (
    <div className="space-y-4 mb-4">
      {items.map(({ title, body }, i) => (
        <div
          key={title}
          className="rounded-2xl p-6 flex gap-5"
          style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
        >
          <span
            className="text-2xl font-bold flex-shrink-0 w-10 text-center"
            style={{ color: BLUE }}
          >
            {String(i + 1).padStart(2, "0")}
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
  );
}

function StepList({ steps }: { steps: string[] }) {
  return (
    <div
      className="rounded-2xl p-6 mb-4"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={step} className="flex items-start gap-4">
            <span
              className="flex items-center justify-center rounded-full text-sm font-bold flex-shrink-0"
              style={{ width: 32, height: 32, background: BLUE, color: "#fff" }}
            >
              {i + 1}
            </span>
            <span className="text-base leading-relaxed pt-1" style={{ color: "#bbb" }}>
              {step}
            </span>
          </li>
        ))}
      </ol>
      <div
        className="flex items-center gap-3 mt-5 pt-4"
        style={{ borderTop: "1px dashed var(--border)" }}
      >
        <span
          className="flex items-center justify-center rounded-full text-base font-bold flex-shrink-0"
          style={{
            width: 32,
            height: 32,
            border: `1px solid ${RED}`,
            color: RED,
          }}
        >
          ↺
        </span>
        <span className="text-base font-semibold" style={{ color: RED }}>
          그리고 다시 1번으로 돌아갑니다.
        </span>
      </div>
    </div>
  );
}

const COMPARE_ROWS = [
  { label: "연평균 상승률", seoul: "7.6%", us: "7.6%", ny: "8.8%" },
  {
    label: "해마다 상승률이 평균에서 벗어난 정도(표준편차)",
    seoul: "15.3%p",
    us: "6.3%p",
    ny: "2.8%p",
  },
  { label: "6년 누적 상승률", seoul: "46%", us: "54%", ny: "65%" },
];

export default function SeoulApartmentVolatilityPage() {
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
            📊 한미 시장 분석
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            서울 집값의 진짜 문제는
          </h1>
          <p className="text-2xl md:text-3xl font-bold mb-3" style={{ color: BLUE }}>
            {"'높이'가 아니라 '출렁임'입니다"}
          </p>
          <p className="text-base mb-6" style={{ color: "#94a3b8", maxWidth: 560 }}>
            {DESCRIPTION}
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
          2026년 12월 기준 · 읽는 시간 약 8분 · 김통찰
        </span>
        <div className="flex flex-wrap gap-2 ml-auto">
          {["서울 아파트", "집값 변동성", "케이스실러", "뉴욕 부동산", "부동산 정책", "한미 비교"].map(
            (tag) => (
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
            )
          )}
        </div>
      </div>

      {/* ── 도입 ── */}
      <section className="mb-14">
        <P>
          저는 한국에서 수십 년 동안 부동산 투자를 해 왔고, 미국에서도 몇 년째
          부동산에 투자하고 있습니다. 두 나라 시장을 모두 겪으면서 늘 눈에 띄는
          차이가 있었습니다. 집값이 오르거나 내릴 때 사람들의 반응이 너무 다르고,
          정부의 대응도 너무 다르다는 점입니다.
        </P>
        <P>
          한국에서는 집값이 움직일 때마다 온 나라가 들썩이고, 정부는 곧바로 대책을
          내놓습니다. 미국에서는 집값이 크게 올라도 분위기가 그렇게까지 뜨거워지지
          않고, 정부가 전국 단위 대책을 쏟아내는 일도 드뭅니다. 왜 이렇게 다를까,
          오랫동안 곰곰이 생각해 봤습니다.
        </P>
        <P>
          {
            "서울 아파트값 이야기가 나오면 \"너무 많이 올랐다\"는 말부터 나옵니다. 그런데 숫자를 들여다보면 조금 다른 그림이 보입니다. "
          }
          <B>서울 집값의 진짜 문제는 높이보다 출렁임에 있습니다.</B>
        </P>
        <P>
          서울 집값은 오를 때 남들보다 더 오르고, 떨어질 때 남들보다 더
          떨어집니다. 저는 이 출렁임이 국민의 불안을 키우고, 불안이 정부 비판으로
          이어지고, 정부가 다시 더 센 대책을 내놓으면서 출렁임이 커지는 악순환이
          반복된다고 봅니다.
        </P>
        <P last>
          이번 글에서는 2020년 이후 서울, 미국 뉴욕, 미국 전국의 집값을 같은
          방식의 지수로 비교해 보겠습니다.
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
          alt="산을 배경으로 아파트 단지가 펼쳐진 도심 풍경"
          className="w-full object-cover"
          style={{ maxHeight: 420 }}
        />
      </div>
      <p className="text-xs mb-14 text-center" style={{ color: "#555" }}>
        Photo by Clark Gu on Unsplash
      </p>

      {/* ── 섹션 1 ── */}
      <section className="mb-14">
        <SectionTitle>숫자로 본 서울, 뉴욕, 미국</SectionTitle>
        <P>
          비교는 실제 거래 가격으로 만든 지수끼리 했습니다. 서울은 한국부동산원
          아파트 실거래가격지수, 미국은 케이스-실러 지수입니다. 둘 다 같은 집이 다시
          팔릴 때의 가격 변화를 추적하는 방식이라 서로 비교하기에 적당합니다.
        </P>

        <figure className="my-6">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--border)", background: "#fff" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/seoul-volatility-2020-2025.png"
              alt="서울 아파트, 뉴욕, 미국 전국 연간 집값 변동률 2020~2025"
              width={2000}
              height={1120}
              loading="lazy"
              className="block w-full"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <figcaption className="text-xs mt-2 text-center" style={{ color: "#666" }}>
            출처: 한국부동산원 아파트 실거래가격지수(서울시 발표), S&amp;P Cotality
            Case-Shiller 지수(미국 전국, 뉴욕 대도시권)
          </figcaption>
        </figure>

        <P>2020~2025년 6년 동안의 결과는 이렇습니다.</P>

        <div
          className="rounded-2xl overflow-x-auto mb-6"
          style={{ border: "1px solid var(--border)" }}
        >
          <table className="w-full text-sm" style={{ minWidth: 480 }}>
            <thead>
              <tr style={{ background: "rgba(59,130,246,0.15)" }}>
                <th className="text-left px-4 py-3 font-bold" style={{ color: BLUE }}>
                  2020~2025년
                </th>
                <th className="text-center px-4 py-3 font-bold" style={{ color: RED }}>
                  서울
                </th>
                <th className="text-center px-4 py-3 font-bold" style={{ color: BLUE }}>
                  미국 전국
                </th>
                <th className="text-center px-4 py-3 font-bold" style={{ color: BLUE }}>
                  뉴욕
                </th>
              </tr>
            </thead>
            <tbody style={{ background: "var(--surface)" }}>
              {COMPARE_ROWS.map(({ label, seoul, us, ny }) => (
                <tr key={label} style={{ borderTop: "1px solid var(--border)" }}>
                  <td className="px-4 py-3" style={{ color: "#888" }}>
                    {label}
                  </td>
                  <td className="px-4 py-3 text-center font-semibold" style={{ color: RED }}>
                    {seoul}
                  </td>
                  <td
                    className="px-4 py-3 text-center font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {us}
                  </td>
                  <td
                    className="px-4 py-3 text-center font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {ny}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <P>
          평균은 거의 같습니다. 그런데{" "}
          <B>서울은 미국 전국보다 2.5배, 뉴욕보다 5배 넘게 크게 흔들렸습니다.</B>{" "}
          흔들린 만큼 손해도 봤습니다. 6년 누적으로는 오히려 미국과 뉴욕이 더 많이
          올랐습니다.
        </P>
        <P>
          가장 극적인 해는 2022년입니다. 금리가 오르자 서울 아파트 실거래가는 한 해
          동안 21.8% 떨어졌습니다. 같은 시기 미국 전국은 고점에서 저점까지 5.0%,
          뉴욕은 2.0% 내리는 데 그쳤습니다. 미국에서 많이 떨어졌다는
          샌프란시스코와 시애틀도 11~12% 수준이었습니다.
        </P>
        <P last>
          오를 때도 마찬가지입니다. 2020년 서울은 23.1% 올라 미국의 두 배를
          넘었고, 2025년에도 13.5% 오르며 다시 크게 튀었습니다. 같은 해 미국 전국은
          1.2% 오르는 데 그쳤습니다.
        </P>
      </section>

      {/* ── 섹션 2 ── */}
      <section className="mb-14">
        <SectionTitle>왜 서울만 크게 출렁일까</SectionTitle>
        <P>서울 시장에는 오르내림을 키우는 장치가 여러 개 겹쳐 있습니다.</P>
        <NumberedCards
          items={[
            {
              title: "전세와 갭투자",
              body: "전세보증금은 사실상 이자 없는 대출 역할을 합니다. 국토연구원 분석에 따르면 전세가격이 1% 오르면 매매가격은 0.655%, 갭투자가 1% 늘면 매매가격은 0.148% 오릅니다. 오를 때는 가격을 밀어 올리고, 내릴 때는 역전세와 급매물로 가격을 끌어내립니다.",
            },
            {
              title: "변동금리 대출",
              body: "한국은 변동금리 대출 비중이 높습니다. 기준금리가 오르면 이자 부담이 곧바로 늘고, 버티지 못한 매물이 쏟아집니다.",
            },
            {
              title: "아파트의 주식화",
              body: "단지와 평형이 표준화되어 있고 실거래가가 바로 공개됩니다. 옆 단지의 신고가 소식이 곧바로 호가에 반영되고, 급매 소식도 똑같이 빠르게 퍼집니다.",
            },
            {
              title: "서울 쏠림",
              body: "한국은행에 따르면 2013년 12월부터 2025년 5월까지 서울과 전국 평균 집값의 상승폭 차이는 69.4%p였습니다. 비교한 7개국 가운데 가장 컸습니다. 수요가 한 곳에 몰릴수록 그곳의 가격은 더 예민하게 움직입니다.",
            },
          ]}
        />
      </section>

      {/* ── 섹션 3 ── */}
      <section className="mb-14">
        <SectionTitle>출렁임은 불안이 되고, 불안은 정부 비판이 된다</SectionTitle>
        <P>
          집은 대부분 가정의 가장 큰 자산입니다. 1~2년 사이에 수억 원이 오르내리면
          집이 있는 사람도, 없는 사람도 불안해집니다. 집이 없는 사람은 지금 못 사면
          영영 못 산다는 조급함을 느낍니다. 집이 있는 사람은 떨어지면 어쩌나 하는
          걱정을 안게 됩니다.
        </P>
        <P>
          이 불안은 곧바로 정부를 향합니다. 한국은 세금, 대출, 공급 대책을 모두
          중앙정부가 쥐고 있기 때문입니다. 2026년 한국갤럽 조사에서는 7월 넷째
          주부터 대통령 직무 부정평가 이유 1위가 계속 부동산 정책이었습니다. 정부
          부동산 정책을 잘한다고 본 응답은 19%, 잘못한다고 본 응답은
          61%였습니다.
        </P>
        <P last>
          앞선 정부들도 비슷한 일을 겪었습니다. 2022년 대선에서는 이전 정부 부동산
          정책에 대한 반발이 큰 변수였다는 분석이 많습니다. 특정 정부만의 문제가
          아니라, 정권이 바뀌어도 되풀이되는 구조라는 점이 중요합니다.
        </P>
      </section>

      {/* ── 섹션 4 ── */}
      <section className="mb-14">
        <SectionTitle>강한 대책이 다시 출렁임을 키운다</SectionTitle>
        <P>
          비판이 커지면 정부는 무언가를 보여 줘야 합니다. 그래서 짧은 시간에 강도
          높은 대책이 연달아 나옵니다. 문제는 이런 대책이 시장을 가라앉히기보다
          출렁임을 더 키우는 경우가 적지 않다는 점입니다. 최근 사례 두 가지를
          보겠습니다.
        </P>
        <NumberedCards
          items={[
            {
              title: "정책 번복",
              body: "2025년 2월 서울시가 잠실·삼성·대치·청담의 토지거래허가구역을 풀었습니다. 해제 직후 일주일여 동안 강남3구 아파트 평균 거래가는 해제 직전보다 약 8% 높았습니다. 집값이 뛰자 한 달 만에 강남3구와 용산구 전체로 범위를 넓혀 다시 묶었습니다. 풀었다 묶었다 하는 사이 시장의 불확실성만 커졌습니다.",
            },
            {
              title: "풍선효과",
              body: "2025년 10·15 대책은 서울 전역을 규제지역과 토지거래허가구역으로 묶었습니다. 대책 직후 서울 월간 상승률은 1.43%에서 0.81%로 낮아졌고, 강남권 상승세도 꺾였습니다. 하지만 1년 동안 서울 아파트값은 10.4% 올랐습니다. 성북구(16.5%), 서대문구(14.4%) 같은 외곽이 평균보다 더 뛰었고, 전세가격도 10% 가까이 올랐습니다.",
            },
          ]}
        />
        <P>
          {
            "이런 일은 상승기에만 생기지 않습니다. 집값이 떨어질 때는 반대로 대출과 세금을 크게 풀어 집을 사라고 권했습니다. 2014년 '빚내서 집 사라'로 불린 부양책이 대표적입니다. "
          }
          <B>오를 때 세게 조이고 내릴 때 세게 푸는 정책이 시장의 오르내림을 더 크게 만드는 셈입니다.</B>
        </P>

        <TipBox>
          물론 출렁임의 출발점은 대부분 금리와 유동성입니다. 2022년 급락도 금리
          인상에서 시작됐습니다. 정책은 원인이라기보다 이미 생긴 출렁임을 키우는
          증폭기에 가깝습니다.
        </TipBox>

        <P>정리하면 이런 고리입니다.</P>
        <StepList
          steps={[
            "서울 집값이 크게 출렁인다.",
            "국민의 불안이 커진다.",
            "불안이 정부 비판으로 이어진다.",
            "정부가 짧은 시간에 강도 높은 대책을 내놓는다.",
            "풍선효과, 전월세 불안, 정책 번복으로 출렁임이 더 커진다.",
          ]}
        />
      </section>

      {/* ── 섹션 5 ── */}
      <section className="mb-14">
        <SectionTitle>미국은 왜 덜 출렁일까</SectionTitle>
        <P>
          미국도 집값이 많이 올랐고, 그만큼 불만도 큽니다. 그런데 출렁임은 훨씬
          작습니다. 이유는 크게 세 가지입니다.
        </P>
        <NumberedCards
          items={[
            {
              title: "30년 고정금리 대출",
              body: "금리가 올라도 기존 집주인의 이자 부담은 그대로입니다. 오히려 낮은 금리를 지키려고 집을 팔지 않아 매물이 줄고, 가격이 버팁니다.",
            },
            {
              title: "나뉘어 있는 책임",
              body: "용도지역과 재산세는 시와 카운티가, 금리는 연준이 정합니다. 비판이 대통령 한 사람에게 몰리지 않으니, 중앙정부가 전국 단위 초강수 대책을 낼 일도 드뭅니다.",
            },
            {
              title: "집 말고도 자산을 불릴 길",
              body: "퇴직연금과 주식 투자가 일상입니다. 집을 한 번 놓쳤다고 뒤처진다는 공포가 한국보다 덜합니다.",
            },
          ]}
        />
        <WarningBox>
          물론 미국 시장이 늘 안정적이었던 것은 아닙니다. 금융위기 때인 2006~2012년
          미국 전국 집값은 27% 떨어졌습니다. 다만 최근 6년만 놓고 보면 두 나라의
          차이는 분명합니다.
        </WarningBox>
      </section>

      {/* ── 마무리 ── */}
      <section className="mb-14">
        <SectionTitle>높이보다 출렁임을 봐야 합니다</SectionTitle>
        <P>
          서울 집값을 두고 얼마나 올랐나만 따지면 해법도 어떻게 누를까에 머뭅니다.
          하지만 문제의 핵심이 출렁임이라면 질문이 달라져야 합니다.{" "}
          <B>어떻게 하면 덜 흔들리게 할 것인가입니다.</B>
        </P>
        <P>
          가격을 단기간에 잡겠다는 목표보다, 몇 년 앞을 내다볼 수 있는 일관된 정책과
          꾸준한 공급이 출렁임을 줄이는 길일 수 있습니다. 정부가 바뀔 때마다 규제와
          부양을 오가는 일이 줄어들수록 시장도 덜 놀랄 것입니다.
        </P>
        <P>
          여러분은 어떻게 보시나요? 서울 집값의 출렁임과 정책의 출렁임, 어느 쪽이
          먼저라고 생각하시나요?
        </P>
        <p className="text-xs leading-relaxed mb-4" style={{ color: "#666" }}>
          자료: 한국부동산원 아파트 실거래가격지수(서울시 발표), S&amp;P Cotality
          Case-Shiller 지수(미국 전국, 뉴욕 대도시권), 한국은행, 국토연구원,
          한국갤럽. 연간 변동률은 12월 기준입니다.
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
      <section className="mt-12 mb-14">
        <SectionTitle sub="한국과 미국 시장을 함께 비교해 보고 싶다면 아래 글들도 읽어보시기 바랍니다.">
          함께 읽으면 좋은 글
        </SectionTitle>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              href: "/blog/dollar-asset-retirement",
              category: "투자 가이드",
              title: "은퇴 자산, 왜 달러로 나눠 담아야 할까 — 서울 아파트 vs 미시간 주택 7년 비교",
              excerpt:
                "2019년부터 2026년까지 원/달러 환율, 서울 아파트, 미시간 주택 가격을 비교했습니다. 집값이 그대로여도 환율만으로 원금이 25% 늘어나는 구조와, 40~50대가 은퇴 자산을 달러로 분산해야 하는 이유를 설명합니다.",
            },
            {
              href: "/blog/us-multi-property-investment",
              category: "투자 가이드",
              title: "미국 다주택 투자의 장점 — 한국과 다른 이유",
              excerpt:
                "한국에서는 다주택자가 규제와 비난의 대상이지만, 미국에서는 임대 공급자이자 투자자로 인정받습니다. 월세 수입, 대출 레버리지, 세금 공제, 1031 Exchange, 지역 다양성까지 미국식 다주택 투자의 다섯 가지 장점을 정리합니다.",
            },
            {
              href: "/blog/us-housing-supply-shortage-lock-in-effect",
              category: "나의 투자 경험담",
              title: "미국, 집을 사고 싶어도 살 수가 없다 — 아무도 팔지 않기 때문",
              excerpt:
                "미국 집값이 고금리에도 버티는 이유, 왜 매물이 없는지 알고 싶으셨나요? 팬데믹 시기 2~3% 고정금리로 대출받은 소유자들이 집을 팔지 못하는 구조를 직접 경험한 투자자 시각으로 정리했습니다.",
            },
            {
              href: "/blog/interest-rate-real-estate-correlation",
              category: "융자/모기지",
              title: "금리가 오르면 미국 집값은 정말 떨어질까요",
              excerpt:
                "2026년 9월 현재 연준 금리와 모기지 금리 동향을 바탕으로, 금리 변화가 미국 부동산 투자에 실제로 어떤 영향을 주는지 한국인 투자자 관점에서 정리합니다.",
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
          덜 출렁이는 시장, 미국 부동산이 궁금하신가요?
        </h2>
        <p className="text-sm mb-8 mx-auto text-blue-100" style={{ maxWidth: 460 }}>
          한국과 미국 두 시장을 모두 겪어 본 경험을 바탕으로 답해 드립니다. 미국
          부동산 투자가 궁금하시면 편하게 문의해 주세요.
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
