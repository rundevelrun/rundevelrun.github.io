import React from "react"
import styled from "styled-components"
import SEO from "components/SEO"
import Layout from "components/Layout"
import VerticalSpace from "components/VerticalSpace"
import { siteUrl } from "../../blog-config"

const play = id => `https://play.google.com/store/apps/details?id=com.rundevelrun.${id}`

const APPS = [
  { icon: "catnap-app.webp", name: "쿨쿨냥 (すやすやねこ)", desc: "줄·칸·무늬마다 고양이 한 마리씩 재우는 논리 퍼즐", site: "https://neko.rundevelrun.com/", play: play("catnap") },
  { icon: "pokaham-app.webp", name: "최애바인더 (推しバインダー)", desc: "최애 영상·포카를 바인더처럼 모으고 링크로 공유", site: "https://pokaham.rundevelrun.com/", play: play("pokaham") },
  { icon: "nanpure-app.webp", name: "낮잠냥 스도쿠 (ひなたねこナンプレ)", desc: "푸는 동안 광고 없는 큰 글씨 스도쿠", site: "https://neko.rundevelrun.com/", play: play("nanpure") },
  { icon: "jareneko-app.webp", name: "골목냥 놀이대장 (じゃれねこ社長)", desc: "고양이 60마리와 장난감으로 노는 탭 RPG", site: "https://neko.rundevelrun.com/", play: play("jareneko") },
  { icon: "kanjiyomi-app.webp", name: "漢字読みクイズ", desc: "일본 상용한자 2,136자 읽기 퀴즈", site: "https://kanji.rundevelrun.com/", play: play("kanjiyomi") },
  { icon: "nekopittan-app.webp", name: "딱맞냥 (ねこぴったん)", desc: "고양이를 상자에 빈틈없이 채우는 퍼즐 게임", site: "https://neko.rundevelrun.com/", play: play("nekopittan") },
  { icon: "ohiruneko-app.webp", name: "낮잠냥 (ひなたねこ)", desc: "고양이를 방석 옆에 앉히는 논리 퍼즐 게임", site: "https://neko.rundevelrun.com/", play: play("ohiruneko") },
  { icon: "tedori-app.webp", name: "手取り計算", desc: "일본 연봉·월급 실수령액(手取り) 계산기", site: "https://tedori.rundevelrun.com/", play: play("tedori") },
  { icon: "furusato-app.webp", name: "ふるさと納税 上限額", desc: "후루사토 납세 공제 한도액 계산기", play: play("furusato") },
  { icon: "jidoshazei-app.webp", name: "自動車税 計算", desc: "일본 자동차세·중량세·경자동차세 계산기", site: "https://kuruma.rundevelrun.com/", play: play("jidoshazei") },
  { icon: "ikukyu-app.webp", name: "育休・産休 給付金計算", desc: "일본 출산·육아휴직 급여 부부 합산 계산기", site: "https://ikukyu.rundevelrun.com/", play: play("ikukyu") },
]

const SITES = [
  { icon: "site-tedori.svg", name: "手取り計算・早見表", desc: "일본 연봉·월급 실수령액 계산과 조견표", url: "https://tedori.rundevelrun.com/" },
  { icon: "site-kuruma.svg", name: "車の維持費", desc: "일본 차종별 자동차 유지비 시뮬레이션", url: "https://kuruma.rundevelrun.com/" },
  { icon: "site-ikukyu.svg", name: "育休・産休 給付金計算", desc: "일본 출산·육아휴직 급여와 실수령액 시뮬레이션", url: "https://ikukyu.rundevelrun.com/" },
  { icon: "site-paycheck.svg", name: "Paycheck Calculator", desc: "미국 50개 주 세후 실수령액 계산기", url: "https://paycheck.rundevelrun.com/" },
  { icon: "site-loanlimit.svg", name: "Loan Limits", desc: "미국 카운티별 FHA·컨포밍 대출 한도", url: "https://loanlimit.rundevelrun.com/" },
]

const Wrapper = styled.div`
  padding: 0 15px;
  max-width: 680px;
  margin: 0 auto;
`

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin: 0 0 8px;
`

const Lead = styled.p`
  font-size: 15px;
  line-height: 1.8;
  color: ${props => props.theme.colors.secondaryText};
  margin: 0 0 32px;
`

const SectionTitle = styled.h2`
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: ${props => props.theme.colors.mutedText};
  margin: 32px 0 12px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const Card = styled.div`
  position: relative;
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 8px;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${props => props.theme.colors.cardHoverBorder};
  }

  & > img {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    flex: none;
  }
`

const Meta = styled.div`
  min-width: 0;
  line-height: 1.5;

  & > div + div {
    margin-top: 2px;
  }
`

const Name = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
`

const Desc = styled.div`
  font-size: 13px;
  color: ${props => props.theme.colors.mutedText};
`

const Links = styled.div`
  font-size: 12.5px;
  margin-top: 2px;
  color: ${props => props.theme.colors.mutedText};

  & > a {
    color: ${props => props.theme.colors.pointColor};
    text-decoration: none;
    white-space: nowrap;
  }

  & > a:hover {
    text-decoration: underline;
  }
`

const host = u => u.replace(/^https:\/\//, "").replace(/\/$/, "")

const joinLinks = items =>
  items.reduce((acc, el, i) => (i ? [...acc, " · ", el] : [el]), [])

const ProjectsPage = () => {
  return (
    <Layout>
      <SEO
        title="만든 것들"
        description="RUN:DEVEL:RUN이 혼자 만들고 운영 중인 Android 앱과 웹사이트"
        url={`${siteUrl}/projects`}
      />
      <VerticalSpace size={40} />
      <Wrapper>
        <Title>만든 것들</Title>
        <Lead>혼자 만들고 운영 중인 앱과 웹사이트예요. 만든 과정은 블로그 글로 정리하고 있어요.</Lead>

        <SectionTitle>📱 Android 앱</SectionTitle>
        <Grid>
          {APPS.map(a => {
            const links = []
            if (a.site) links.push(<a key="s" href={a.site} target="_blank" rel="noopener">{host(a.site)}</a>)
            if (a.play) links.push(<a key="p" href={a.play} target="_blank" rel="noopener">Google Play</a>)
            if (a.soon) links.push(<span key="soon">곧 출시</span>)
            return (
              <Card key={a.name}>
                <img src={`/projects/${a.icon}`} alt="" width="48" height="48" loading="lazy" />
                <Meta>
                  <Name>{a.name}</Name>
                  <Desc>{a.desc}</Desc>
                  <Links>{joinLinks(links)}</Links>
                </Meta>
              </Card>
            )
          })}
        </Grid>

        <SectionTitle>🌐 웹사이트</SectionTitle>
        <Grid>
          {SITES.map(s => (
            <Card key={s.name}>
              <img src={`/projects/${s.icon}`} alt="" width="48" height="48" loading="lazy" />
              <Meta>
                <Name>{s.name}</Name>
                <Desc>{s.desc}</Desc>
                <Links><a href={s.url} target="_blank" rel="noopener">{host(s.url)}</a></Links>
              </Meta>
            </Card>
          ))}
        </Grid>
      </Wrapper>
      <VerticalSpace size={40} />
    </Layout>
  )
}

export default ProjectsPage
