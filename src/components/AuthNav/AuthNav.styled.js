import { NavLink } from 'react-router-dom';
import { styled } from 'styled-components';

export const AuthBox = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;

  @media (max-width: 680px) {
    justify-content: center;

    a {
      min-height: 34px;
      padding: 3px 7px;
      font-size: 11px;
    }
  }
`;

export const AuthLink = styled(NavLink)`
  display: inline-flex;
  min-height: 28px;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  padding: 2px 7px;
  font-size: 12px;
  text-decoration: none;
  border: 2px outset #000;
  border-radius: 22px;
  text-transform: uppercase;
  background-color: var(--app-surface-muted);
  color: #1f2937;
  transition:
    transform 180ms ease,
    background-color 180ms ease,
    color 180ms ease;

  &.active,
  &:hover {
    background-color: #1f2937;
    color: white;
    transform: scale(1.04);
  }
`;
