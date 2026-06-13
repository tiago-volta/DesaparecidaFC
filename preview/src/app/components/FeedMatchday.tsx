import {
  FeedFooterStripes,
  FeedHeader,
  FeedMetaRow,
  FeedRoot,
  FeedTitle,
  FeedVsBlock,
  FeedZone,
} from "../feed-shared";
import { FEED_LAYOUT, FEED_TYPO } from "../feed-typography";

interface FeedMatchdayProps {
  jornada: string;
  season: string;
  adversario: string;
  dia: string;
  hora: string;
  local: string;
  homeLogo?: string;
  awayLogo?: string;
  leagueLogo?: string;
}

export function FeedMatchday({
  jornada,
  season,
  adversario,
  dia,
  hora,
  local,
  homeLogo,
  awayLogo,
  leagueLogo,
}: FeedMatchdayProps) {
  return (
    <FeedRoot>
      <FeedZone top={FEED_LAYOUT.headerTop}>
        <FeedHeader
          jornada={jornada}
          center={season}
          leagueLogo={leagueLogo}
          metaFontSize={FEED_TYPO.headerMeta}
          leagueLogoSize={FEED_TYPO.leagueLogo}
        />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.titleTop}>
        <FeedTitle size={FEED_TYPO.matchdayTitle}>NEXT MATCH</FeedTitle>
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.vsTop}>
        <FeedVsBlock
          homeLogo={homeLogo}
          awayLogo={awayLogo}
          awayName={adversario}
          homeLogoSize={FEED_TYPO.logoSize}
          awayLogoSize={FEED_TYPO.logoSize}
          awayLogoScale={FEED_TYPO.awayLogoScale}
          gap={FEED_TYPO.logoGap}
          vsFontSize={FEED_TYPO.vs}
          teamNameFontSize={FEED_TYPO.teamName}
        />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.metaTop}>
        <FeedMetaRow
          dia={dia}
          hora={hora}
          local={local}
          iconSize={FEED_TYPO.metaIcon}
          labelFontSize={FEED_TYPO.metaLabel}
          valueFontSize={FEED_TYPO.metaValue}
        />
      </FeedZone>

      <FeedFooterStripes dfcFontSize={FEED_TYPO.footerDfc} />
    </FeedRoot>
  );
}
