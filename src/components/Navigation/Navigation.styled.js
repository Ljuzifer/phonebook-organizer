import { NavLink } from 'react-router-dom';
import { styled } from 'styled-components';

export const NavThumb = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;

  @media (max-width: 680px) {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px;
  }

  @media (max-width: 420px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const NavigationLink = styled(NavLink)`
  display: inline-flex;
  min-height: 28px;
  min-width: 94px;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  padding: 2px 7px;
  border: 3px outset #94a3b8;
  border-radius: 8px;
  background-color: #94a3b8;
  color: #1f2937;
  font-weight: 700;
  font-size: 13px;
  transition:
    transform 180ms ease,
    background-color 180ms ease,
    color 180ms ease;

  @media (max-width: 680px) {
    width: 100%;
    min-width: 0;
    min-height: 34px;
    padding: 3px 5px;
    border-width: 3px;
    font-size: 13px;
  }

  @media (max-width: 420px) {
    font-size: 12px;
  }

  &.active,
  &:hover {
    border-color: #334155;
    background-color: #334155;
    color: #fff;
    transform: scale(1.03);
  }
`;
