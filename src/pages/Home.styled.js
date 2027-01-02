import { Link } from 'react-router-dom';
import { styled, createGlobalStyle } from 'styled-components';
import { Box } from 'components/GlobalStyle';
import HomeImage from '../images/home.jpg';

export const HomeGlobalStyle = createGlobalStyle`
body {
  background-image: url(${HomeImage});
}
`;

export const HomeBox = styled(Box)`
  width: min(960px, calc(100% - 32px));
  padding: clamp(20px, 4vw, 40px);
`;

export const Hero = styled.section`
  padding: clamp(18px, 4vw, 32px);
  border: 2px outset darkgrey;
  border-radius: 16px;
  background: rgba(202, 202, 202, 0.62);
`;

export const HeroEyebrow = styled.p`
  margin-bottom: 10px;
  color: #334155;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
`;

export const Greeting = styled.p`
  margin-bottom: 10px;
  color: #1f2937;
  font-size: clamp(18px, 3vw, 24px);
  font-weight: 700;
  overflow-wrap: anywhere;
`;

export const HeroTitle = styled.h1`
  && {
    max-width: 100%;
    margin: 0 auto 12px;
    padding: 6px 12px;
    border: 4px outset midnightblue;
    border-radius: 8px;
    background: lightgoldenrodyellow;
    color: midnightblue;
    font-size: clamp(25px, 5vw, 40px);
    overflow-wrap: anywhere;
  }
`;

export const HeroText = styled.p`
  max-width: 620px;
  margin: 0 auto;
  color: #1f2937;
  font-size: clamp(14px, 2vw, 17px);
  line-height: 1.6;
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 22px;
`;

export const HomeButtonLink = styled(Link)`
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  padding: 8px 16px;
  border: 2px outset #334155;
  border-radius: 12px;
  background: #475569;
  color: white;
  font-weight: 700;
  text-decoration: none;
  transition: transform 160ms ease, background-color 160ms ease;

  &:hover {
    background: #1f2937;
    transform: translateY(-1px);
  }
`;

export const HomeButton = styled(HomeButtonLink)`
  border-color: #64748b;
  background: rgba(226, 232, 240, 0.9);
  color: #1f2937;

  &:hover {
    background: #cbd5e1;
  }
`;

export const Intro = styled.div`
  margin: 28px 0 16px;

  h2 {
    && {
      margin-bottom: 0;
    }
  }
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 14px;
  text-align: left;
`;

const FeatureBase = styled.article`
  position: relative;
  display: grid;
  min-width: 0;
  min-height: 160px;
  align-content: start;
  justify-items: start;
  gap: 9px;
  padding: 16px;
  border: 2px outset darkgrey;
  border-radius: 14px;
  background: rgba(202, 202, 202, 0.8);
  color: #1f2937;
  text-align: left;

  > svg:last-child {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 19px;
    height: 19px;
  }
`;

export const FeatureCard = styled(FeatureBase)``;

export const FeatureLink = styled(FeatureBase).attrs({ as: Link })`
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease;

  &:hover,
  &:focus-visible {
    background: rgba(226, 232, 240, 0.94);
    box-shadow: 0 8px 18px rgba(15, 23, 42, 0.18);
    transform: translateY(-2px);
  }
`;

export const FeatureIcon = styled.span`
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 2px outset #64748b;
  border-radius: 11px;
  background: rgba(248, 250, 252, 0.72);
  color: midnightblue;

  svg {
    width: 21px;
    height: 21px;
  }
`;

export const FeatureTitle = styled.h3`
  && {
    margin: 2px 0 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: midnightblue;
    font-size: 18px;
  }
`;

export const FeatureDescription = styled.p`
  max-width: 34ch;
  color: #334155;
  font-size: 13px;
  line-height: 1.5;
`;
